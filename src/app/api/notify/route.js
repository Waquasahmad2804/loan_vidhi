import { sendQueryEmail } from "@/lib/sendQueryEmail";

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildLoanApplicationEmail(body) {
  const {
    applicationId,
    loanType,
    amount,
    employmentType,
    monthlyIncome,
    name,
    mobile,
    email,
    city,
  } = body;

  const subject = `[Loan Vidhi] New application — ${loanType} (${applicationId})`;
  const lines = [
    `New loan / insurance query from the website`,
    ``,
    `Reference ID: ${applicationId}`,
    `Product: ${loanType}`,
    `Amount: ₹${Number(amount).toLocaleString("en-IN")}`,
    `Employment: ${employmentType}`,
    `Monthly income: ₹${Number(monthlyIncome).toLocaleString("en-IN")}`,
    ``,
    `Name: ${name}`,
    `Mobile: ${mobile}`,
    `Email: ${email}`,
    `City: ${city}`,
    ``,
    `Submitted at: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST`,
  ];

  const text = lines.join("\n");
  const html = `
    <h2 style="color:#0068A8;font-family:sans-serif;">New application</h2>
    <table style="font-family:sans-serif;font-size:14px;line-height:1.6;">
      <tr><td><strong>Reference ID</strong></td><td>${escapeHtml(applicationId)}</td></tr>
      <tr><td><strong>Product</strong></td><td>${escapeHtml(loanType)}</td></tr>
      <tr><td><strong>Amount</strong></td><td>₹${escapeHtml(Number(amount).toLocaleString("en-IN"))}</td></tr>
      <tr><td><strong>Employment</strong></td><td>${escapeHtml(employmentType)}</td></tr>
      <tr><td><strong>Monthly income</strong></td><td>₹${escapeHtml(Number(monthlyIncome).toLocaleString("en-IN"))}</td></tr>
      <tr><td colspan="2"><hr/></td></tr>
      <tr><td><strong>Name</strong></td><td>${escapeHtml(name)}</td></tr>
      <tr><td><strong>Mobile</strong></td><td>${escapeHtml(mobile)}</td></tr>
      <tr><td><strong>Email</strong></td><td>${escapeHtml(email)}</td></tr>
      <tr><td><strong>City</strong></td><td>${escapeHtml(city)}</td></tr>
    </table>
  `;

  return { subject, text, html };
}

function buildInsuranceQuoteEmail(body) {
  const {
    applicationId,
    insuranceType,
    coverAmount,
    coverDetail,
    name,
    mobile,
    email,
    city,
  } = body;

  const subject = `[Loan Vidhi] Insurance quote — ${insuranceType} (${applicationId})`;
  const text = [
    `New insurance quote request`,
    ``,
    `Reference ID: ${applicationId}`,
    `Plan: ${insuranceType}`,
    `Cover amount: ₹${Number(coverAmount).toLocaleString("en-IN")}`,
    `Detail: ${coverDetail}`,
    ``,
    `Name: ${name}`,
    `Mobile: ${mobile}`,
    `Email: ${email}`,
    `City: ${city}`,
    ``,
    `Submitted at: ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST`,
  ].join("\n");

  const html = `
    <h2 style="color:#009045;font-family:sans-serif;">Insurance quote request</h2>
    <table style="font-family:sans-serif;font-size:14px;line-height:1.6;">
      <tr><td><strong>Reference ID</strong></td><td>${escapeHtml(applicationId)}</td></tr>
      <tr><td><strong>Plan</strong></td><td>${escapeHtml(insuranceType)}</td></tr>
      <tr><td><strong>Cover amount</strong></td><td>₹${escapeHtml(Number(coverAmount).toLocaleString("en-IN"))}</td></tr>
      <tr><td><strong>Detail</strong></td><td>${escapeHtml(coverDetail)}</td></tr>
      <tr><td colspan="2"><hr/></td></tr>
      <tr><td><strong>Name</strong></td><td>${escapeHtml(name)}</td></tr>
      <tr><td><strong>Mobile</strong></td><td>${escapeHtml(mobile)}</td></tr>
      <tr><td><strong>Email</strong></td><td>${escapeHtml(email)}</td></tr>
      <tr><td><strong>City</strong></td><td>${escapeHtml(city)}</td></tr>
    </table>
  `;

  return { subject, text, html };
}

function buildNewsletterEmail(body) {
  const { email, source = "Footer newsletter" } = body;
  const subject = `[Loan Vidhi] Newsletter signup — ${email}`;
  const text = `New newsletter / update request\n\nEmail: ${email}\nSource: ${source}\nTime: ${new Date().toISOString()}`;
  const html = `<p><strong>Newsletter signup</strong></p><p>Email: ${escapeHtml(email)}</p><p>Source: ${escapeHtml(source)}</p>`;
  return { subject, text, html };
}

function buildSupportEmail(body) {
  const { name, email, mobile, message, topic = "General support" } = body;
  const subject = `[Loan Vidhi] Support — ${topic}`;
  const text = [
    `Support / query`,
    `Topic: ${topic}`,
    name ? `Name: ${name}` : null,
    email ? `Email: ${email}` : null,
    mobile ? `Mobile: ${mobile}` : null,
    ``,
    message,
  ]
    .filter(Boolean)
    .join("\n");
  const html = `<p><strong>${escapeHtml(topic)}</strong></p><pre style="white-space:pre-wrap;font-family:sans-serif;">${escapeHtml(text)}</pre>`;
  return { subject, text, html };
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { type } = body;

    if (!type) {
      return Response.json({ error: "Missing type" }, { status: 400 });
    }

    let payload;

    switch (type) {
      case "loan_application": {
        const required = ["applicationId", "loanType", "amount", "name", "mobile", "email", "city"];
        if (required.some((key) => !body[key] && body[key] !== 0)) {
          return Response.json({ error: "Missing required fields" }, { status: 400 });
        }
        payload = buildLoanApplicationEmail(body);
        break;
      }
      case "insurance_quote": {
        const required = [
          "applicationId",
          "insuranceType",
          "coverAmount",
          "coverDetail",
          "name",
          "mobile",
          "email",
          "city",
        ];
        if (required.some((key) => !body[key] && body[key] !== 0)) {
          return Response.json({ error: "Missing required fields" }, { status: 400 });
        }
        payload = buildInsuranceQuoteEmail(body);
        break;
      }
      case "newsletter": {
        if (!body.email?.trim()) {
          return Response.json({ error: "Email required" }, { status: 400 });
        }
        payload = buildNewsletterEmail(body);
        break;
      }
      case "support": {
        if (!body.email?.trim()) {
          return Response.json({ error: "Email required" }, { status: 400 });
        }
        if (!body.message?.trim()) {
          return Response.json({ error: "Message required" }, { status: 400 });
        }
        payload = buildSupportEmail(body);
        break;
      }
      default:
        return Response.json({ error: "Unknown type" }, { status: 400 });
    }

    await sendQueryEmail(payload);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("[api/notify]", error);
    return Response.json({ error: "Failed to send notification email" }, { status: 500 });
  }
}