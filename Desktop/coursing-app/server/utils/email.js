import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

export const sendWelcomeEmail = async (to, name) => {
    await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to,
        subject: 'Welcome to Coursing! 🎓',
        html: `
        <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,0.1)">
          <div style="background:linear-gradient(135deg,#667eea,#764ba2);padding:36px;text-align:center">
            <h1 style="color:#fff;margin:0;font-size:28px">Welcome to Coursing!</h1>
          </div>
          <div style="padding:32px">
            <p style="font-size:16px;color:#333">Hi <strong>${name}</strong>,</p>
            <p style="color:#555;line-height:1.7">Thank you for joining <strong>Coursing</strong> — your gateway to world-class online education.</p>
            <p style="color:#555;line-height:1.7">Explore thousands of courses taught by expert instructors and start your learning journey today.</p>
            <div style="text-align:center;margin:28px 0">
              <a href="${process.env.CLIENT_URL}/courses" style="background:linear-gradient(135deg,#667eea,#764ba2);color:#fff;padding:14px 36px;border-radius:7px;text-decoration:none;font-weight:700;font-size:15px">
                Browse Courses
              </a>
            </div>
            <p style="color:#aaa;font-size:12px;text-align:center;margin-top:24px">© ${new Date().getFullYear()} Coursing. All rights reserved.</p>
          </div>
        </div>`,
    });
};

export const sendEnrollmentEmail = async (to, name, courseName, coursePrice) => {
    await transporter.sendMail({
        from: process.env.SMTP_FROM,
        to,
        subject: `🎉 Enrollment Confirmed — ${courseName}`,
        html: `
        <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;background:#fff;border-radius:10px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,0.1)">
          <div style="background:linear-gradient(135deg,#27ae60,#1abc9c);padding:36px;text-align:center">
            <h1 style="color:#fff;margin:0;font-size:26px">Enrollment Confirmed!</h1>
          </div>
          <div style="padding:32px">
            <p style="font-size:16px;color:#333">Hi <strong>${name}</strong>,</p>
            <p style="color:#555;line-height:1.7">You are now enrolled in:</p>
            <div style="background:#f8f9fb;border-left:4px solid #27ae60;padding:16px 20px;border-radius:6px;margin:16px 0">
              <p style="margin:0;font-size:18px;font-weight:700;color:#2c3e50">${courseName}</p>
              <p style="margin:6px 0 0;color:#27ae60;font-weight:700;font-size:15px">Amount paid: $${coursePrice}</p>
            </div>
            <p style="color:#555;line-height:1.7">You can access your course anytime from your dashboard.</p>
            <div style="text-align:center;margin:28px 0">
              <a href="${process.env.CLIENT_URL}/student/my-courses" style="background:linear-gradient(135deg,#27ae60,#1abc9c);color:#fff;padding:14px 36px;border-radius:7px;text-decoration:none;font-weight:700;font-size:15px">
                Go to My Courses
              </a>
            </div>
            <p style="color:#aaa;font-size:12px;text-align:center;margin-top:24px">© ${new Date().getFullYear()} Coursing. All rights reserved.</p>
          </div>
        </div>`,
    });
};
