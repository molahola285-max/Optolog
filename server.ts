import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { generateClinicalLogbookMarkdown } from './src/utils/historyGenerator.js';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Initialize Gemini AI Client
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  // API Endpoint: AI Clinical Logbook Generator
  app.post('/api/generate-logbook', async (req, res) => {
    try {
      const caseData = req.body;
      
      // If Gemini client is available, call gemini-3.6-flash
      if (ai) {
        const prompt = `You are an expert University Clinical Optometry Supervisor and Senior Optometrist.
You are given a structured patient examination record from a Primary Eye Care clinic.
Convert this structured data into a comprehensive, professional, university-level optometry clinical case logbook write-up following the EXACT 3-PARAGRAPH NARRATIVE TEMPLATE STYLE provided below.

CRITICAL LOGBOOK FORMATTING & NARRATIVE TEMPLATE:

Follow this exact structure and tone (do not deviate or add extraneous bullet lists unless necessary):

PARAGRAPH 1 (Case History & Demographics):
"A [Age]-year-old [Occupation/Retired] [Male/Female] presented with a [Duration] history of [Chief Complaint] in [affected eye(s)] [triggers/relieving factors]. His/Her ocular history was [ocular history details, spectacle/contact lens wear status, prior surgeries]. His/Her systemic history was significant for [systemic conditions, e.g., diabetes, hypertension, allergies]."

PARAGRAPH 2 (Clinical Examination Findings - Visual Acuity, Refraction, Anterior, Posterior & Special Tests):
"Distance visual acuity with [presenting spectacles/unaided] was [VA OD and OS]. Subjective refraction improved [VA details for OD and OS with spherical/cylindrical correction]. Near visual acuity improved to [Near VA] with [Near Add]. Anterior segment examination revealed [Anterior segment findings for OD and OS, e.g., tear film stability, cornea, cataracts]. Posterior segment examination showed [Posterior segment/Fundus findings OD and OS, e.g., optic disc, C/D ratio, ISNT rule, macula, vessel changes, exudates]. Special diagnostic testing (e.g. Amsler test) demonstrated [Special test findings, e.g. supranasal scotoma, IOP, color vision]."

PARAGRAPH 3 (Provisional Diagnoses, Management Plan & Follow-Up):
"The provisional diagnoses were [list of provisional diagnoses for OD and OS]. The patient was advised to [spectacle updates, near add adjustments]. Additional management included [medications, e.g. artificial tears frequency, lifestyle/lighting advice, UV protection, patient education]. [If referral needed: Due to (retinal/ocular findings) and systemic history, the patient was referred to (ophthalmologist/specialist) for further assessment]. A follow-up appointment was scheduled in [follow-up timeframe/TCA] for reassessment of [visual acuity, refraction, slit lamp examination, Amsler test, and fundus evaluation]."

TEMPLATE REFERENCE EXAMPLE TO MATCH IN STYLE AND ELEGANCE:
"A 70-year-old retired male presented with a one-year history of progressively blurred vision in both eyes despite wearing his current spectacles. The symptoms were more noticeable under dim illumination and were not relieved by any self-treatment. His ocular history was unremarkable except for presbyopia requiring near addition. He was a full-time spectacle wearer with no history of contact lens wear, ocular surgery, or ocular medications. His systemic history was significant for diabetes mellitus, hypertension, hypercholesterolaemia, hepatitis B, and liver cirrhosis.

Distance visual acuity with the presenting spectacles was reduced in the right eye but remained good in the left eye. Subjective refraction improved the left eye to 6/6; however, visual acuity in the right eye remained reduced despite refraction, suggesting pathology beyond refractive error. Near visual acuity improved to N5 in both eyes with a +2.75 D near addition. Anterior segment examination revealed reduced tear film stability, indicated by a tear break-up time occurring immediately after blinking, consistent with dry eye disease. Bilateral nuclear sclerosis cataracts were also observed. Posterior segment examination showed a healthy optic disc with a cup-to-disc ratio of 0.4 following the ISNT rule, grade 1 neovascularisation, and peripheral hard exudates. Amsler grid testing demonstrated a supranasal scotoma in the right eye.

The provisional diagnoses were age-related dry eye disease, bilateral nuclear sclerosis cataracts, and suspected diabetic retinopathy. The patient was advised to update his spectacle prescription and increase the near addition to improve reading performance. Additional management included preservative-free non-preserved artificial tears four times daily, the use of brighter illumination during near tasks, patient education regarding cataract progression and timing of cataract surgery, and wearing sunglasses for ultraviolet protection. Due to the retinal findings and significant systemic history of diabetes, the patient was referred to an ophthalmologist for further assessment and confirmation of diabetic retinopathy. A follow-up appointment was scheduled in six months for reassessment of visual acuity, refraction, slit lamp examination, Amsler grid testing, and fundus evaluation."

STRUCTURED PATIENT DATA:
${JSON.stringify(caseData, null, 2)}

Generate the clinical logbook write-up matching the user data to this exact narrative template format in beautiful Markdown paragraphs.`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: prompt,
        });

        if (response.text) {
          return res.json({ success: true, report: response.text });
        }
      }

      // Fallback if AI not available or returned empty
      const fallbackReport = generateClinicalLogbookMarkdown(caseData);
      return res.json({ success: true, report: fallbackReport, isFallback: true });
    } catch (error: any) {
      console.error('Error generating AI logbook report:', error);
      // Fallback
      const fallbackReport = generateClinicalLogbookMarkdown(req.body);
      return res.json({ success: true, report: fallbackReport, isFallback: true, error: error.message });
    }
  });

  // API Endpoint: Differential Diagnosis Assistant
  app.post('/api/ddx-assistant', async (req, res) => {
    try {
      const { chiefComplaint, abnormalFindings, medicalHistory } = req.body;

      if (ai) {
        const prompt = `As an optometry clinical educator, analyze the following chief complaint and abnormal ocular findings:
Chief Complaint: ${JSON.stringify(chiefComplaint)}
Abnormal Findings (Anterior, Posterior, Special Tests): ${JSON.stringify(abnormalFindings)}
Medical History: ${JSON.stringify(medicalHistory)}

Provide 3 to 5 differential diagnosis suggestions formatted as a JSON array of objects:
[
  {
    "condition": "Name of Condition",
    "reasoning": "Clinical rationale explaining why these specific signs/symptoms point to this condition",
    "eye": "OD" | "OS" | "BE"
  }
]
Respond ONLY with valid JSON.`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.6-flash',
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
          },
        });

        if (response.text) {
          const suggestions = JSON.parse(response.text);
          return res.json({ success: true, suggestions });
        }
      }

      return res.json({ success: false, suggestions: [] });
    } catch (err: any) {
      console.error('DDX Assistant error:', err);
      return res.json({ success: false, suggestions: [], error: err.message });
    }
  });

  // Serve static or Vite middleware
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    // Fallback catch-all for SPA routes in dev mode
    app.use('*', async (req, res, next) => {
      const url = req.originalUrl;
      try {
        let template = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Optometry Logbook Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
