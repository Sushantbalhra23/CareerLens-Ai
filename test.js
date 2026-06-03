const str = `Here is your personalized frontend roadmap: { "kanban": [ { "title": "Phase 1: HTML/CSS Foundations", "status": "todo" } ], "dailyTasks": [ { "title": "Learn HTML basics", "date": "2026-03-01" } ], "calendar": [ { "title": "Learn HTML basics", "date": "2026-03-01" } ], "roadmapText": "This roadmap is designed to help you become a skilled frontend developer in 3 months." } Note: This is a general roadmap and may need to be adjusted based on your individual needs and progress.`;
const match = str.match(/\{[\s\S]*\}/);
if (match) {
    try {
        JSON.parse(match[0]);
        console.log("Parsed successfully!");
    } catch (e) {
        console.log("Parse failed:", e.message);
        console.log("Extracted:", match[0]);
    }
} else {
    console.log("No match");
}
