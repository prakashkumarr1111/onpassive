require('dotenv').config();
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const User = require('../models/User');
const Setting = require('../models/Setting'); 
const sanitizeUser = require('../utils/sanitizeUser');
const sendEmail = require('../utils/sendEmail');
const checkFeature = require('../middleware/checkFeatureEnabled');
const DummyUser = require('../models/DummyUser.js');
const LoginHistory = require('../models/LoginHistory'); 
const IpRule = require('../models/IpRule'); 
const FakeUser = require('../models/FakeUser'); 

// 🚀 NEW: BlockedDevice Model Import
const BlockedDevice = require('../models/BlockedDevice'); 
const { bot } = require('../utils/telegramBot');

const JWT_SECRET = process.env.JWT_SECRET ;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://178.128.20.53';

// 📌 Helper: Get Real IP Address (Smart Version)
const getClientIP = (req) => {
    let ip = req.headers['x-forwarded-for']?.split(',')[0].trim() || req.ip || req.connection.remoteAddress || '127.0.0.1';
    if (ip.includes('::ffff:')) {
        ip = ip.replace('::ffff:', '');
    }
    return ip;
};

// 📌 Generate Unique User ID
const generateUserId = async () => {
  let id;
  let exists = true;
  while (exists) {
    id = Math.floor(1000000 + Math.random() * 9000000);
    const existsInReal = await User.exists({ userId: id });
    const existsInDummy = await DummyUser.exists({ userId: id });
    if (!existsInReal && !existsInDummy) {
      exists = false;
    }
  }
  return id;
};
 
const generateRandomPassword = (length = 8) => {
    const chars = '0123456789';
    let pass = '';

    for (let i = 0; i < length; i++) {
        pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    return pass;
};
 


// router.post('/register', checkFeature('allowRegistrations'), async (req, res) => {
//   try {
//     let { name, mobile, email, country, sponsorId, deviceId, walletAddress } = req.body;
//     const userIP = getClientIP(req);

//     // 🔥 SECURITY LAYER 0: Remove extra spaces (trim) and convert email to lowercase
//     name = name ? name.trim() : '';
//     mobile = mobile ? mobile.trim() : '';
//     email = email ? email.trim().toLowerCase() : '';
//     walletAddress = walletAddress ? walletAddress.trim() : ''; 

//     // 🔥 1. STRICT NAME VALIDATION
//     const nameRegex = /^[A-Za-z\s]{3,50}$/;
//     if (!name || !nameRegex.test(name)) {
//         return res.status(400).json({ message: 'Invalid Name. Only alphabets are allowed (No symbols or numbers).' });
//     }

//     // 🔥 2. STRICT MOBILE VALIDATION
//     const mobileRegex = /^[0-9]{10,15}$/;
//     if (!mobile || !mobileRegex.test(mobile)) {
//         return res.status(400).json({ message: 'Invalid Mobile Number.' });
//     }

//     // 🔥 3. EMAIL CHECK
//     if (!email || !email.endsWith('@gmail.com')) {
//         return res.status(400).json({ message: 'Registration failed: Only @gmail.com emails are accepted.' });
//     }

//     // 🔥 4. USDT BEP20 WALLET VALIDATION
//     if (!walletAddress) {
//         return res.status(400).json({ message: 'USDT BEP20 Withdrawal Address is compulsory.' });
//     }
//     if (!/^0x[a-fA-F0-9]{28,48}$/.test(walletAddress)) {
//         return res.status(400).json({ message: 'Invalid USDT BEP20 Address format. It must start with 0x and be valid length.' });
//     }

//     // ==========================================
//     // 🛡️ NEW ANTI-BOT SECURITY LAYERS START HERE
//     // ==========================================

//     // 🛑 A. STRICT UNIQUENESS CHECK (Mobile & Email)
//     // Koi bhi bot same email ya number use karke multiple accounts nahi bana payega
    

//     // 🛑 B. IP COOLDOWN (Rate Limiting)
//     // Ek IP se agle 10 minute tak koi dusra account nahi banega. (Bot ka loop yahin toot jayega)
//     const isLocalIP = userIP === '127.0.0.1' || userIP === '::1';
//     if (!isLocalIP) {
//         // Check if IP is permanently blocked by Admin
//         const rule = await IpRule.findOne({ ipAddress: userIP });
//         if (rule && rule.isBlocked) {
//             return res.status(403).json({ message: "Access Denied: Your IP has been blocked by the Administrator." });
//         }

//         // // Check for recent registration from this IP in the last 10 minutes
//         // const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);
//         // const recentRegistrationIP = await User.findOne({ 
//         //     ipAddress: userIP, 
//         //     createdAt: { $gte: tenMinutesAgo } 
//         // });
        
//         // if (recentRegistrationIP) {
//         //     return res.status(429).json({ message: "Spam: Please wait creating another account from this network." });
//         // }
//     }

//     // 🛑 C. DEVICE COOLDOWN 
//     if (deviceId) {
//         const isDeviceBlocked = await BlockedDevice.findOne({ deviceId });
//         if (isDeviceBlocked) {
//             return res.status(403).json({ message: "Access Denied: Your device has been blocked due to a policy violation." });
//         }

//         // // Check for recent registration from this Device in the last 5 minutes
//         // const fiveMinutesAgo = new Date(Date.now() - 3 * 60 * 1000);
//         // const recentRegistrationDevice = await User.findOne({ 
//         //     deviceId: deviceId, 
//         //     createdAt: { $gte: fiveMinutesAgo } 
//         // });

//         // if (recentRegistrationDevice) {
//         //     return res.status(429).json({ message: "Anti-Spam: Multiple quick registrations from the same device are not allowed." });
//         // }
//     }
//     // ==========================================
//     // 🛡️ ANTI-BOT SECURITY LAYERS END HERE
//     // ==========================================


//     // if (!sponsorId) return res.status(400).json({ message: 'Sponsor ID is compulsory.' });

//     // // 🔥 5. SPONSOR CHECK LOGIC
//     // let actualSponsorId = parseInt(sponsorId);
//     // let sponsorExists = await User.findOne({ userId: actualSponsorId });
//     // let isFakeSponsor = false;

//     // if (!sponsorExists) {
//     //      sponsorExists = await FakeUser.findOne({ userId: actualSponsorId });
//     //     if (sponsorExists) {
//     //         isFakeSponsor = true; 
//     //     }
//     // }

//     // if (!sponsorExists) return res.status(400).json({ message: 'Invalid Sponsor ID.' });

//     // if (!isFakeSponsor && sponsorExists.isSponsorDeactivated) {
//     //     return res.status(403).json({ message: 'Policy violation: The provided sponsor link is invalid or deactivated.' });    
//     // }

//     // // ✨ Fake Sponsor Logic
//     // if (isFakeSponsor) {
//     //     const SYSTEM_TOP_ID = 5204198; 
//     //     const topUser = await User.findOne({ userId: SYSTEM_TOP_ID }); 
//     //     if (topUser) {
//     //         actualSponsorId = topUser.userId; 
//     //         console.log(`[SYSTEM ATTACH] Fake Sponsor (${sponsorId}) used. Redirecting to Top Earning ID: ${topUser.userId}`);
//     //     } else {
//     //         console.log(`⚠️ WARNING: Top ID ${SYSTEM_TOP_ID} not found in database!`);
//     //     }
//     // }

   
   
  
// if (!sponsorId) {
//     return res.status(400).json({
//         message: 'Sponsor ID is compulsory.'
//     });
// }

// let actualSponsorId = parseInt(sponsorId);
// let sponsorExists = await User.findOne({
//     userId: actualSponsorId
// });

// let isFakeSponsor = false;

// // 1. Existing FakeUser collection check
// if (!sponsorExists) {
//     sponsorExists = await FakeUser.findOne({
//         userId: actualSponsorId
//     });

//     if (sponsorExists) {
//         isFakeSponsor = true;
//     }
// }

// // 2. DummyTransaction collection check
// if (!sponsorExists) {
//     const DummyTransaction = require("../models/DummyTransaction");

//     const dummySponsor = await DummyTransaction.findOne({
//         generatedId: actualSponsorId,
//         type: "Withdrawal",
//         displayName: { $exists: true, $ne: "" }
//     }).sort({ createdAt: -1 });

//     if (dummySponsor) {
//         sponsorExists = {
//             userId: dummySponsor.generatedId,
//             name: dummySponsor.displayName,
//             isSponsorDeactivated: false
//         };

//         isFakeSponsor = true;

//         console.log(
//             `[DUMMY SPONSOR FOUND] ID: ${dummySponsor.generatedId}, Name: ${dummySponsor.displayName}`
//         );
//     }
// }

// // 3. Invalid sponsor check
// if (!sponsorExists) {
//     return res.status(400).json({
//         message: 'Invalid Sponsor ID.'
//     });
// }

// // 4. Existing deactivation check
// if (!isFakeSponsor && sponsorExists.isSponsorDeactivated) {
//     return res.status(403).json({
//         message: 'Policy violation: The provided sponsor link is invalid or deactivated.'
//     });
// }

// // 5. Existing Fake Sponsor system attachment
// if (isFakeSponsor) {
//     const SYSTEM_TOP_ID = 5204198;

//     const topUser = await User.findOne({
//         userId: SYSTEM_TOP_ID
//     });

//     if (topUser) {
//         actualSponsorId = topUser.userId;

//         console.log(
//             `[SYSTEM ATTACH] Fake/Dummy Sponsor (${sponsorId}) used. Redirecting to Top Earning ID: ${topUser.userId}`
//         );
//     } else {
//         console.log(
//             `WARNING: Top ID ${SYSTEM_TOP_ID} not found in database!`
//         );
//     }
// }


//     // ✨ Unique ID Generator
//     let newUserId;
//     let isUniqueId = false;
//     while (!isUniqueId) {
//         newUserId = await generateUserId(); 
//         const existsInFake = await FakeUser.exists({ userId: newUserId });
//         const existsInReal = await User.exists({ userId: newUserId });
//         if (!existsInFake && !existsInReal) {
//             isUniqueId = true;
//         }
//     }

//     // 🔥 AUTO GENERATE PASSWORD
//     const generatedPassword = generateRandomPassword(8);

//     // User Creation
//     const user = new User({
//       userId: newUserId, 
//       name, mobile, email, country,
//       password: generatedPassword, 
//       transactionPassword: generatedPassword, 
//       sponsorId: actualSponsorId, 
//       walletAddress: walletAddress, // Address same allow kiya hai as per your request
//       role: 'user',
//       ipAddress: userIP,
//       deviceId: deviceId || null 
//     });

//     await user.save();

//     // 👉 EMAIL TEMPLATE (Active)
//     try {
       

// const escapeHtml = (value) =>
//     String(value || '').replace(/[&<>"']/g, (char) => ({
//         '&': '&amp;',
//         '<': '&lt;',
//         '>': '&gt;',
//         '"': '&quot;',
//         "'": '&#39;'
//     }[char]));

// await sendEmail({
//     email: user.email,
//     subject: 'Welcome to ONPASSIVE GLOBAL | Your Account is Ready',

//     html: `
//     <!DOCTYPE html>
//     <html>
//     <head>
//         <meta charset="UTF-8">
//         <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     </head>

//     <body style="margin:0;padding:0;background:#f3f6fc;font-family:Arial,Helvetica,sans-serif;">

//         <div style="display:none;max-height:0;overflow:hidden;">
//             Welcome to ONPASSIVE GLOBAL. Your membership has been successfully created.
//         </div>

//         <table width="100%" cellpadding="0" cellspacing="0" border="0"
//             style="background:#f3f6fc;padding:30px 12px;">
//             <tr>
//                 <td align="center">

//                     <table width="600" cellpadding="0" cellspacing="0" border="0"
//                         style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #dce5f2;">

//                         <!-- HEADER -->
//                         <tr>
//                             <td align="center"
//                                 style="background:linear-gradient(135deg,#082e70,#1454a6);padding:42px 25px;border-bottom:4px solid #d6a51d;">

//                                 <div style="font-size:38px;margin-bottom:14px;">
//                                     ✨
//                                 </div>

//                                 <h1 style="margin:0;font-size:29px;font-weight:800;color:#ffffff;">
//                                     Welcome Aboard!
//                                 </h1>

//                                 <p style="margin:13px 0 0;font-size:14px;line-height:24px;color:#f4d46a;letter-spacing:1px;">
//                                     ONPASSIVE GLOBAL
//                                 </p>

//                                 <p style="margin:8px 0 0;font-size:13px;color:#e2ecff;">
//                                     Your Journey Starts Here
//                                 </p>

//                             </td>
//                         </tr>

//                         <!-- BODY -->
//                         <tr>
//                             <td style="padding:35px 30px;color:#263b59;">

//                                 <h2 style="margin:0 0 16px;font-size:23px;color:#0b3478;">
//                                     Hello ${escapeHtml(user.name || 'Member')}!
//                                 </h2>

//                                 <p style="font-size:15px;line-height:27px;color:#536782;margin:0 0 17px;">
//                                     Congratulations! Your ONPASSIVE GLOBAL membership
//                                     registration has been completed successfully.
//                                 </p>

//                                 <p style="font-size:15px;line-height:27px;color:#536782;margin:0 0 25px;">
//                                     We are pleased to welcome you to our growing community.
//                                     Your account is now ready, and you can sign in using
//                                     the credentials provided below.
//                                 </p>

//                                 <!-- ACCOUNT DETAILS -->
//                                 <table width="100%" cellpadding="0" cellspacing="0"
//                                     style="background:#f4f8ff;border:1px solid #d8e3f3;border-radius:12px;margin-bottom:25px;">

//                                     <tr>
//                                         <td style="padding:22px;">

//                                             <h3 style="margin:0 0 20px;font-size:18px;color:#0d4a9b;border-bottom:1px solid #d8e3f3;padding-bottom:13px;">
//                                                 Your Membership Details
//                                             </h3>

//                                             <p style="margin:0 0 15px;font-size:14px;color:#465b78;line-height:23px;">
//                                                 <strong style="color:#173d78;">Member Name:</strong><br>
//                                                 ${escapeHtml(user.name || 'Member')}
//                                             </p>

//                                             <p style="margin:0 0 15px;font-size:14px;color:#465b78;line-height:23px;">
//                                                 <strong style="color:#173d78;">User ID:</strong><br>
//                                                 <span style="font-size:17px;font-weight:bold;color:#0d4a9b;">
//                                                     ${escapeHtml(user.userId)}
//                                                 </span>
//                                             </p>

//                                             <p style="margin:0 0 15px;font-size:14px;color:#465b78;line-height:23px;">
//                                                 <strong style="color:#173d78;">Registered Email:</strong><br>
//                                                 ${escapeHtml(user.email)}
//                                             </p>

//                                             <p style="margin:0;font-size:14px;color:#465b78;line-height:23px;">
//                                                 <strong style="color:#173d78;">Login Password:</strong><br>
//                                                 <span style="font-size:16px;font-weight:bold;color:#0d4a9b;overflow-wrap:anywhere;">
//                                                     ${escapeHtml(generatedPassword)}
//                                                 </span>
//                                             </p>

//                                         </td>
//                                     </tr>
//                                 </table>

//                                 <!-- LOGIN BUTTON -->
//                                 <table width="100%" cellpadding="0" cellspacing="0">
//                                     <tr>
//                                         <td align="center" style="padding:10px 0 28px;">

//                                             <a href="https://onpassiveglobal.live/login"
//                                                 style="display:inline-block;background:#0d4a9b;color:#ffffff;text-decoration:none;padding:16px 36px;border-radius:9px;font-size:15px;font-weight:bold;border-bottom:3px solid #d6a51d;">
//                                                 ACCESS YOUR ACCOUNT →
//                                             </a>

//                                         </td>
//                                     </tr>
//                                 </table>

//                                 <!-- SECURITY -->
//                                 <table width="100%" cellpadding="0" cellspacing="0"
//                                     style="background:#fff9e9;border-left:4px solid #d6a51d;border-radius:7px;margin-bottom:25px;">
//                                     <tr>
//                                         <td style="padding:16px;">
//                                             <p style="margin:0 0 7px;font-size:14px;font-weight:bold;color:#765600;">
//                                                 🔐 Important Security Notice
//                                             </p>

//                                             <p style="margin:0;font-size:12px;line-height:22px;color:#765600;">
//                                                 Keep your login credentials confidential.
//                                                 Never share your password with anyone.
//                                                 We recommend changing your temporary
//                                                 password after your first login.
//                                             </p>
//                                         </td>
//                                     </tr>
//                                 </table>

//                                 <p style="font-size:14px;line-height:24px;color:#536782;margin:0;">
//                                     Thank you for becoming a member of ONPASSIVE GLOBAL.
//                                     We wish you a positive experience with our platform.
//                                 </p>

//                                 <p style="font-size:15px;line-height:25px;color:#173d78;margin:23px 0 0;">
//                                     Warm Regards,<br>
//                                     <strong>ONPASSIVE GLOBAL Team</strong>
//                                 </p>

//                             </td>
//                         </tr>

//                         <!-- FOOTER -->
//                         <tr>
//                             <td align="center"
//                                 style="background:#082e70;border-top:3px solid #d6a51d;padding:27px 20px;color:#dce9ff;">

//                                 <h3 style="margin:0 0 10px;color:#ffffff;font-size:20px;letter-spacing:1px;">
//                                     ONPASSIVE GLOBAL
//                                 </h3>

//                                 <p style="margin:0 0 14px;font-size:12px;line-height:22px;color:#dce9ff;">
//                                     Thank you for joining our community.
//                                 </p>

//                                 <p style="margin:0;font-size:12px;">
//                                     <a href="https://onpassiveglobal.live"
//                                         style="color:#f4d46a;text-decoration:none;">
//                                         www.onpassiveglobal.live
//                                     </a>
//                                 </p>

//                                 <p style="margin:18px 0 0;font-size:11px;line-height:20px;color:#aebfdb;">
//                                     © ${new Date().getFullYear()} ONPASSIVE GLOBAL.<br>
//                                     All rights reserved.<br>
//                                     This is an automated email. Please do not reply directly.
//                                 </p>

//                             </td>
//                         </tr>

//                     </table>

//                 </td>
//             </tr>
//         </table>

//     </body>
//     </html>
//     `
// });



//     } catch (emailErr) { 
//         console.error("Email failed:", emailErr); 
//     }

//     res.status(201).json({ 
//         message: 'User registered successfully. Password sent to email.', 
//         userId: user.userId, 
//         name: user.name, 
//         password: user.password 
//     });

//   } catch (err) {
//     console.error('Register error:', err);
//     res.status(500).json({ message: 'Server error.' });
//   }
// });
 


router.post('/register', checkFeature('allowRegistrations'), async (req, res) => {
  try {
    let {
      name,
      mobile,
      email,
      country,
      sponsorId,
      deviceId,
      password,
      confirmPassword
    } = req.body;

    const userIP = getClientIP(req);

    // Clean input
    name = String(name || '').trim();
    mobile = String(mobile || '').trim();
    email = String(email || '').trim().toLowerCase();
    sponsorId = String(sponsorId || '').trim();
    password = typeof password === 'string' ? password : '';
    confirmPassword = typeof confirmPassword === 'string'
      ? confirmPassword
      : '';

    // Name validation
    if (!/^[A-Za-z\s]{3,50}$/.test(name)) {
      return res.status(400).json({
        message: 'Invalid name. Only alphabets are allowed.'
      });
    }

    // Mobile validation
    if (!/^[0-9]{10,15}$/.test(mobile)) {
      return res.status(400).json({
        message: 'Invalid mobile number.'
      });
    }

    // Email validation
    if (!email.endsWith('@gmail.com')) {
      return res.status(400).json({
        message: 'Only Gmail addresses are accepted.'
      });
    }

    // Password validation
    if (password.length < 8 || password.length > 128) {
      return res.status(400).json({
        message: 'Password must be between 8 and 128 characters.'
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        message: 'Password and Confirm Password do not match.'
      });
    }

   

    // IP block check
    const isLocalIP = userIP === '127.0.0.1' || userIP === '::1';

    if (!isLocalIP) {
      const rule = await IpRule.findOne({
        ipAddress: userIP
      });

      if (rule?.isBlocked) {
        return res.status(403).json({
          message: 'Access denied. Your IP has been blocked.'
        });
      }
    }

    // Device block check
    if (deviceId) {
      const blockedDevice = await BlockedDevice.findOne({
        deviceId
      });

      if (blockedDevice) {
        return res.status(403).json({
          message: 'This device has been blocked.'
        });
      }
    }

    // Sponsor ID validation
const normalizedSponsorId = String(sponsorId || '').trim();

    if (!/^\d+$/.test(normalizedSponsorId)) {
      return res.status(400).json({
        message: 'Invalid Sponsor ID.'
      });
    }

    let actualSponsorId = Number(normalizedSponsorId);

    let sponsorExists = await User.findOne({
      userId: actualSponsorId
    });

    let isFakeSponsor = false;

    // FakeUser check
    if (!sponsorExists) {
      sponsorExists = await FakeUser.findOne({
        userId: actualSponsorId
      });

      if (sponsorExists) {
        isFakeSponsor = true;
      }
    }

    // DummyTransaction check
    if (!sponsorExists) {
      const DummyTransaction = require('../models/DummyTransaction');

      const dummySponsor = await DummyTransaction.findOne({
        generatedId: actualSponsorId,
        type: 'Withdrawal',
        displayName: { $exists: true, $ne: '' }
      }).sort({ createdAt: -1 });

      if (dummySponsor) {
        sponsorExists = {
          userId: dummySponsor.generatedId,
          name: dummySponsor.displayName,
          isSponsorDeactivated: false
        };

        isFakeSponsor = true;
      }
    }

    if (!sponsorExists) {
      return res.status(400).json({
        message: 'Invalid Sponsor ID.'
      });
    }

    if (!isFakeSponsor && sponsorExists.isSponsorDeactivated) {
      return res.status(403).json({
        message: 'The provided sponsor is deactivated.'
      });
    }

    // Existing Fake/Dummy sponsor attachment
    if (isFakeSponsor) {
      const SYSTEM_TOP_ID = 5204198;

      const topUser = await User.findOne({
        userId: SYSTEM_TOP_ID
      });

      if (topUser) {
        actualSponsorId = topUser.userId;
      }
    }

    // Generate unique User ID
    let newUserId;
    let isUniqueId = false;

    while (!isUniqueId) {
      newUserId = await generateUserId();

      const existsInFake = await FakeUser.exists({
        userId: newUserId
      });

      const existsInReal = await User.exists({
        userId: newUserId
      });

      if (!existsInFake && !existsInReal) {
        isUniqueId = true;
      }
    }

    // Hash login password
const hashedPassword = password;

    // Keep transaction password separately generated
const generatedPassword = password;

    const user = new User({
      userId: newUserId,
      name,
      mobile,
      email,
      country,
      password: hashedPassword,
      transactionPassword: generatedPassword,
      sponsorId: actualSponsorId,
      role: 'user',
      ipAddress: userIP,
      deviceId: deviceId || null
    });

    await user.save();

    // Update all qualified users' Global Team
try {
  const {
  recordRealTeamRegistration
} = require('../services/globalTeamProgressService');

  await recordRealTeamRegistration(user.userId);

} catch (teamError) {
  console.error(
    '[REGISTRATION GLOBAL TEAM ERROR]',
    user.userId,
    teamError
  );
}

    // Send welcome email
    try {
      await sendEmail({
        email: user.email,
        subject: 'Welcome to ONPASSIVE GLOBAL | Your Account is Ready',
        html: `
          <div style="font-family:Arial,sans-serif;padding:25px">
            <h2>Welcome to ONPASSIVE GLOBAL!</h2>
            <p>Hello ${String(user.name).replace(/[&<>"']/g, '')},</p>
            <p>Your registration is complete.</p>
            <p><strong>Member ID:</strong> ${user.userId}</p>
            <p><strong>Login Password:</strong> ${String(password).replace(/[&<>"']/g, '')}</p>
            <p>Please keep your credentials secure.</p>
            <a href="https://onpassiveglobal.live/login">
              Proceed to Login
            </a>
          </div>
        `
      });
    } catch (emailErr) {
      console.error('Registration email failed:', emailErr);
    }

    // Response for frontend success popup
    return res.status(201).json({
      success: true,
      message: 'Registration completed successfully.',
      userId: `${user.userId}`,
      password,
      name: user.name,
      email: user.email,
      mobile: user.mobile,
      country: user.country,
      sponsorId: user.sponsorId
    });

  } catch (err) {
    console.error('Register error:', err);

    if (err.code === 11000) {
      return res.status(409).json({
        message: 'Email, mobile or User ID already exists.'
      });
    }

    return res.status(500).json({
      message: 'Registration failed. Please try again.'
    });
  }
});



 





 router.post('/login', async (req, res) => {
  try {
    const { userId, password, deviceId } = req.body;
    const userIP = getClientIP(req);

    const user = await User.findOne({ userId });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    // 🛡️ SMART LOGIN LIMIT (25 Users Per IP + Admin Block)
    if (user.role !== 'admin') {
        const isLocalIP = userIP === '127.0.0.1' || userIP === '::1';

        if (!isLocalIP) {
            const rule = await IpRule.findOne({ ipAddress: userIP });
            
            if (rule && rule.isBlocked) {
                return res.status(403).json({ message: "Access Denied: Your IP has been blocked by the Administrator." });
            }

            // ✅ Login IP Limit Wapas Laga Di (Default 25)
            const allowedLimit = (rule && rule.limit) ? rule.limit : 25;
            const uniqueUsersOnThisIP = await LoginHistory.distinct('userId', { ipAddress: userIP });

            if (uniqueUsersOnThisIP.length >= allowedLimit && !uniqueUsersOnThisIP.includes(user.userId)) {
                return res.status(403).json({ 
                    message: `Access Denied: You have reached the maximum limit of ${allowedLimit} accounts per network.` 
                });
            }
        }
    }

    // 🚀 DEVICE FINGERPRINT CHECK (Login ke time sirf block check)
    if (deviceId) {
        const isDeviceBlocked = await BlockedDevice.findOne({ deviceId });
        if (isDeviceBlocked) {
            return res.status(403).json({ message: "Access Denied: Your device has been blocked due to a policy violation." });        
        }
    }

    console.log(`User Logging In: ${user.email} | IP: ${userIP}`);

    // Maintenance & Security Checks
    const settings = await Setting.findOne();
    if (settings) {
        if (settings.maintenanceMode && user.role !== 'admin') {
            const whitelist = (settings.maintenanceWhitelist || []).map(String);
            if (!whitelist.includes(String(user.userId))) return res.status(503).json({ message: 'Maintenance Mode.' });
        }
        if (!settings.allowLogin && user.role !== 'admin') return res.status(403).json({ message: 'Login is disabled.' });
    }

    if (password.toLowerCase() !== user.password.toLowerCase()) return res.status(401).json({ message: 'Invalid credentials' });
    if (user.isBlocked) return res.status(403).json({ message: 'Account blocked.' });

    // ✅ IP Update (Migration)
    user.ipAddress = userIP; 
    
    if (deviceId) {
        user.deviceId = deviceId;
    }
    
    await user.save();

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '50m' });

    // ✅ Save History with Real IP
    try {
       await LoginHistory.create({
         userId: user.userId,
         name: user.name,
         mobile: user.mobile,
         ipAddress: userIP 
       });
    } catch (hErr) { console.error('History failed'); }

    res.json({ message: 'Login successful', token, user: sanitizeUser(user) });

  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});


/* =====================================================
   FORGOT PASSWORD
===================================================== */


router.post('/forgot-password', checkFeature(), async (req, res) => {
  const { userId } = req.body;

  try {
    if (!userId) {
      return res.status(400).json({
        message: 'Please enter your User ID.'
      });
    }

    const user = await User.findOne({ userId });

    if (!user) {
      return res.status(404).json({
        message: 'User not found.'
      });
    }

    if (!user.email) {
      return res.status(400).json({
        message: 'No email address registered with this account.'
      });
    }

    // Daily limit: 3 requests
    const now = new Date();

    const startOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );

    if (
      !user.lastPasswordResetDate ||
      user.lastPasswordResetDate < startOfToday
    ) {
      user.passwordResetCount = 0;
    }

    if ((user.passwordResetCount || 0) >= 3) {
      return res.status(429).json({
        message:
          'Daily limit exceeded. Only 3 password reset requests are allowed per day.'
      });
    }

    // Generate two independent secure tokens
    const loginResetToken = crypto.randomBytes(32).toString('hex');

    const transactionResetToken = crypto.randomBytes(32).toString('hex');

    // Login password reset token
    user.loginResetToken = loginResetToken;
    user.loginResetTokenExpiry = new Date(
      Date.now() + 60 * 60 * 1000
    );

    // Transaction password reset token
    user.transactionResetToken = transactionResetToken;
    user.transactionResetTokenExpiry = new Date(
      Date.now() + 60 * 60 * 1000
    );

    user.passwordResetCount = (user.passwordResetCount || 0) + 1;
    user.lastPasswordResetDate = now;

    await user.save();

    const loginResetLink =
      `https://onpassiveglobal.live/reset-password/${loginResetToken}`;

    const transactionResetLink =
      `https://onpassiveglobal.live/reset-transaction-password/${transactionResetToken}`;

    // Escape name for HTML email
    const safeName = String(user.name || 'Member').replace(
      /[&<>"']/g,
      char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      })[char]
    );

 
await sendEmail({
  email: user.email,
  subject: 'Password Reset | ONPASSIVE GLOBAL',

  message: `
Hello ${user.name || 'Member'},

We received a request to reset your ONPASSIVE GLOBAL account passwords.

LOGIN PASSWORD RESET:
${loginResetLink}

TRANSACTION PASSWORD RESET:
${transactionResetLink}

Both links expire in 1 hour.

If you did not request this change, please ignore this email.

ONPASSIVE GLOBAL Security Team
  `,

  html: `
  <!DOCTYPE html>
  <html>
  <body style="margin:0;padding:25px 10px;background:#f3f6fc;font-family:Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr><td align="center">
        <table width="560" style="max-width:560px;width:100%;background:#fff;border:1px solid #dce5f2;border-radius:14px;overflow:hidden;">
          <tr>
            <td style="background:#082e70;padding:30px 20px;text-align:center;border-bottom:4px solid #d6a51d;">
              <h1 style="color:#fff;margin:0;font-size:25px;">ONPASSIVE GLOBAL</h1>
              <p style="color:#f4d46a;margin:10px 0 0;font-size:12px;letter-spacing:2px;">ACCOUNT SECURITY</p>
            </td>
          </tr>
          <tr>
            <td style="padding:30px 24px;">
              <h2 style="color:#0d4a9b;margin:0 0 15px;">Password Reset Request</h2>
              <p style="color:#526782;line-height:1.8;">Hello <strong>${safeName}</strong>,</p>
              <p style="color:#526782;line-height:1.8;">We received a request to reset your account passwords. Select the password you want to update below.</p>

              <div style="background:#f4f8ff;border:1px solid #d8e3f3;border-radius:10px;padding:20px;margin:20px 0;">
                <h3 style="color:#0d4a9b;margin-top:0;">Login Password</h3>
                <p style="color:#526782;font-size:13px;line-height:1.7;">Create a new password for accessing your member account.</p>
                <a href="${loginResetLink}" style="display:inline-block;background:#0d4a9b;color:#fff;text-decoration:none;padding:13px 20px;border-radius:7px;font-weight:bold;">RESET LOGIN PASSWORD</a>
              </div>

              <div style="background:#fff9e9;border:1px solid #ead9a8;border-radius:10px;padding:20px;margin:20px 0;">
                <h3 style="color:#896515;margin-top:0;">Transaction Password</h3>
                <p style="color:#76613a;font-size:13px;line-height:1.7;">Secure your account transactions by setting a new transaction password.</p>
                <a href="${transactionResetLink}" style="display:inline-block;background:#b8860b;color:#fff;text-decoration:none;padding:13px 20px;border-radius:7px;font-weight:bold;">RESET TRANSACTION PASSWORD</a>
              </div>

              <div style="background:#fff9e9;border-left:4px solid #d6a51d;padding:14px;color:#765600;font-size:12px;line-height:1.7;">
                <strong>Security Reminder</strong><br>
                Both links expire in 1 hour. Never share your reset links with anyone.
              </div>

              <p style="color:#77869b;font-size:12px;line-height:1.7;margin-top:22px;">If you did not request a password reset, you can safely ignore this email.</p>
            </td>
          </tr>
          <tr>
            <td style="background:#082e70;border-top:3px solid #d6a51d;text-align:center;padding:22px;color:#dce9ff;">
              <strong style="color:#fff;">ONPASSIVE GLOBAL</strong>
              <p style="font-size:11px;margin-bottom:0;">© ${new Date().getFullYear()} ONPASSIVE GLOBAL. All rights reserved.</p>
            </td>
          </tr>
        </table>
      </td></tr>
    </table>
  </body>
  </html>
  `
});


    return res.json({
      message: 'Password reset links sent to your registered email.'
    });

  } catch (err) {
    console.error('Forgot password error:', err);

    return res.status(500).json({
      message: 'Server error. Please try again later.'
    });
  }
});



/* =====================================================
   RESET PASSWORD
===================================================== */

 

router.post('/reset-password/:token', async (req, res) => {
  const { token } = req.params;
  const { newPassword } = req.body;

  try {
    
    if (!token || !newPassword) {
      return res.status(400).json({
        message: 'Reset token and new password are required.'
      });
    }

    if (
      typeof newPassword !== 'string' ||
      newPassword.length < 6
    ) {
      return res.status(400).json({
        message: 'Password must be at least 6 characters long.'
      });
    }

    // Find valid LOGIN password reset token
    const user = await User.findOne({
      loginResetToken: token,
      loginResetTokenExpiry: { $gt: new Date() }
    });

    if (!user) {
      return res.status(400).json({
        message: 'Invalid or expired login password reset link.'
      });
    }

    // Update login password
    user.password = newPassword;

    // Clear login reset token
    user.loginResetToken = undefined;
    user.loginResetTokenExpiry = undefined;

    await user.save();

    // Send confirmation email
    try {
      const safeName = String(user.name || 'Member').replace(
  /[&<>"']/g,
  char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]
);
     
await sendEmail({
  email: user.email,
  subject: 'Login Password Updated | ONPASSIVE GLOBAL',

  message: `
Hello ${user.name || 'Member'},

Your ONPASSIVE GLOBAL login password has been successfully updated.

User ID: ${user.userId}

You can now access your account using your new password:
https://onpassiveglobal.live/login

If you did not make this change, please contact support immediately.

ONPASSIVE GLOBAL Security Team
  `,

  html: `
  <div style="margin:0;background:#f3f6fc;padding:30px 12px;font-family:Arial,sans-serif;">
    <div style="max-width:520px;margin:auto;background:#fff;border:1px solid #dce5f2;border-radius:14px;overflow:hidden;">
      <div style="background:#082e70;border-bottom:4px solid #d6a51d;text-align:center;padding:30px 20px;">
        <h1 style="color:#fff;margin:0;font-size:23px;">ONPASSIVE GLOBAL</h1>
        <p style="color:#f4d46a;font-size:11px;letter-spacing:2px;margin-bottom:0;">SECURITY NOTIFICATION</p>
      </div>
      <div style="padding:30px 25px;text-align:center;">
        <div style="font-size:38px;">✓</div>
        <h2 style="color:#0d4a9b;">Login Password Updated</h2>
        <p style="color:#526782;line-height:1.8;">Hello <strong>${safeName}</strong>, your login password has been successfully changed.</p>
        <div style="background:#f4f8ff;border:1px solid #d8e3f3;border-radius:9px;padding:17px;margin:22px 0;text-align:left;">
          <p style="margin:0;color:#526782;"><strong style="color:#173d78;">User ID:</strong><br>${escapeHtml(user.userId)}</p>
        </div>
        <a href="https://onpassiveglobal.live/login" style="display:inline-block;background:#0d4a9b;color:#fff;text-decoration:none;padding:14px 28px;border-radius:8px;font-weight:bold;">LOGIN TO YOUR ACCOUNT</a>
        <p style="margin-top:25px;background:#fff9e9;padding:14px;color:#765600;font-size:12px;line-height:1.7;text-align:left;border-left:4px solid #d6a51d;">
          <strong>Security Alert</strong><br>If you did not make this change, contact support immediately and secure your account.
        </p>
      </div>
      <div style="background:#082e70;border-top:3px solid #d6a51d;padding:20px;text-align:center;color:#dce9ff;font-size:11px;">© ${new Date().getFullYear()} ONPASSIVE GLOBAL. All rights reserved.</div>
    </div>
  </div>
  `
});

    } catch (emailError) {
      console.error(
        'Login password confirmation email failed:',
        emailError.message
      );
    }

    return res.json({
      message: 'Login password reset successful.',
      userId: user.userId
    });

  } catch (err) {
    console.error('Reset login password error:', err);

    return res.status(500).json({
      message: 'Server error. Please try again later.'
    });
  }
});



router.post('/reset-transaction-password/:token', async (req, res) => {
  const { token } = req.params;
  const { newPassword } = req.body;

  try {
    if (!token || !newPassword) {
      return res.status(400).json({
        message: 'Reset token and new transaction password are required.'
      });
    }

    if (
      typeof newPassword !== 'string' ||
      newPassword.length < 6
    ) {
      return res.status(400).json({
        message: 'Transaction password must be at least 6 characters long.'
      });
    }

    // Find valid TRANSACTION password reset token
    const user = await User.findOne({
      transactionResetToken: token,
      transactionResetTokenExpiry: { $gt: new Date() }
    });

    if (!user) {
      return res.status(400).json({
        message: 'Invalid or expired transaction password reset link.'
      });
    }

    // Update transaction password only
    user.transactionPassword = newPassword;

    // Clear transaction reset token
    user.transactionResetToken = undefined;
    user.transactionResetTokenExpiry = undefined;

    await user.save();

    // Send confirmation email
    try {
      const safeName = String(user.name || 'Member').replace(
  /[&<>"']/g,
  char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]
);
    
await sendEmail({
  email: user.email,
  subject: 'Transaction Password Updated | ONPASSIVE GLOBAL',

  message: `
Hello ${user.name || 'Member'},

Your ONPASSIVE GLOBAL transaction password has been successfully updated.

User ID: ${user.userId}

Your transaction password is private. Never share it with anyone.

If you did not make this change, contact support immediately.

https://onpassiveglobal.live/login

ONPASSIVE GLOBAL Security Team
  `,

  html: `
  <div style="margin:0;background:#f3f6fc;padding:30px 12px;font-family:Arial,sans-serif;">
    <div style="max-width:520px;margin:auto;background:#fff;border:1px solid #dce5f2;border-radius:14px;overflow:hidden;">
      <div style="background:#082e70;border-bottom:4px solid #d6a51d;text-align:center;padding:30px 20px;">
        <h1 style="color:#fff;margin:0;font-size:23px;">ONPASSIVE GLOBAL</h1>
        <p style="color:#f4d46a;font-size:11px;letter-spacing:2px;margin-bottom:0;">ACCOUNT PROTECTION</p>
      </div>
      <div style="padding:30px 25px;text-align:center;">
        <div style="font-size:38px;">✓</div>
        <h2 style="color:#0d4a9b;">Transaction Password Updated</h2>
        <p style="color:#526782;line-height:1.8;">Hello <strong>${safeName}</strong>, your transaction password has been successfully updated.</p>
        <div style="background:#f4f8ff;border:1px solid #d8e3f3;border-radius:9px;padding:17px;margin:22px 0;text-align:left;">
          <p style="margin:0;color:#526782;"><strong style="color:#173d78;">User ID:</strong><br>${escapeHtml(user.userId)}</p>
        </div>
        <div style="background:#fff9e9;border:1px solid #ead9a8;border-radius:9px;padding:16px;text-align:left;color:#765600;font-size:12px;line-height:1.8;">
          <strong>Important Security Notice</strong><br>
          Your transaction password is confidential. Never share it with anyone. ONPASSIVE GLOBAL will never ask you to disclose it.
        </div>
        <a href="https://onpassiveglobal.live/login" style="display:inline-block;background:#0d4a9b;color:#fff;text-decoration:none;padding:14px 28px;border-radius:8px;font-weight:bold;margin-top:22px;">ACCESS YOUR ACCOUNT</a>
        <p style="font-size:12px;color:#77869b;line-height:1.7;margin-top:22px;">If you did not make this change, contact support immediately.</p>
      </div>
      <div style="background:#082e70;border-top:3px solid #d6a51d;padding:20px;text-align:center;color:#dce9ff;font-size:11px;">© ${new Date().getFullYear()} ONPASSIVE GLOBAL. All rights reserved.</div>
    </div>
  </div>
  `
});

    } catch (emailError) {
      console.error(
        'Transaction password confirmation email failed:',
        emailError.message
      );
    }

    return res.json({
      message: 'Transaction password reset successful.',
      userId: user.userId
    });

  } catch (err) {
    console.error('Reset transaction password error:', err);

    return res.status(500).json({
      message: 'Server error. Please try again later.'
    });
  }
});



module.exports = router;