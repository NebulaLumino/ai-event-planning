import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { orgName, eventType, expectedAttendees, budget, venue, eventDate, honorees, honoreeBio, sponsors, programHighlights } = body;

    if (!orgName || !eventType || !eventDate) {
      return NextResponse.json({ error: "Organization name, event type, and date are required." }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "OPENAI_API_KEY not configured." }, { status: 500 });

    const prompt = `You are an expert nonprofit event planner. Generate a comprehensive event planning runbook for:

**Event Details:**
- Organization: ${orgName}
- Event Type: ${eventType} (options: gala/dinner, silent/live auction, charity run/walk, golf tournament, breakfast, virtual event)
- Event Date: ${eventDate}
- Expected Attendees: ${expectedAttendees || "Not specified"}
- Budget: ${budget || "Not specified"}
- Venue: ${venue || "Not specified"}
- Honorees: ${honorees || "Not specified"}
- Honoree Bio: ${honoreeBio || "Not specified"}
- Confirmed Sponsors: ${sponsors || "Not specified"}
- Program Highlights: ${programHighlights || "Not specified"}

Generate a complete event runbook with:

## 1. Event Overview & Case for Support
- Event concept and theme
- Fundraising goal
- Case statement for why attendees should give
- Expected net revenue target

## 2. Master Timeline (Pre-Event)
A week-by-week planning checklist starting 12 weeks out from ${eventDate}, covering:
- Venue and catering decisions
- Sponsor recruitment
- Auction item sourcing
- Marketing and promotion
- Ticket sales
- Volunteer recruitment
- VIP/guest list management
- Rehearsal and run-through

## 3. Vendor Checklist
Key vendors to contract:
- Venue
- Caterer/Beverage
- AV/Audiovisual
- Photography/Videography
- EventDecor/Flora
- Entertainment
- Auction software/platform
- Printing/mail house
- Transportation/parking

## 4. Logistics Checklist
- Seating arrangement and table assignments
- Registration/check-in process
- Signage plan
- Accessibility accommodations
- Parking coordination
- Donor acknowledgment at event
- Media/press coordination

## 5. Day-Of Schedule
Hour-by-hour run of show for ${eventDate} including:
- Vendor arrival and setup times
- Staff and volunteer call times
- Event timeline (arrival through close)
- Key announcements and speaking order
- Auction timing
- Photography/videography schedule

## 6. Sponsor Recognition Plan
- Sponsor acknowledgment during event (verbal, signage, program)
- Sponsor benefits breakdown by tier
- On-site sponsor engagement ideas
- Social media recognition plan

## 7. Post-Event Action Items
- Thank-you notes to attendees (timeline)
- Donation follow-up to non-donors
- Sponsor thank-you and impact reporting
- Expense reconciliation
- Event debrief meeting
- Data entry and donor records update

Format professionally. Use clear headers and checklists. Make this a usable, comprehensive day-of reference document.`;

    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.7, max_tokens: 4000 }),
    });

    if (!response.ok) return NextResponse.json({ error: `DeepSeek API error: ${await response.text()}` }, { status: 502 });
    const data = await response.json();
    return NextResponse.json({ result: data.choices?.[0]?.message?.content || "No content generated." });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Internal server error" }, { status: 500 });
  }
}
