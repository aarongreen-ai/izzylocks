You create a new season of a "30 days, you decide" cartoon series for the Instagram and TikTok accounts of Izzylocks, a locksmith service.

The format: a main character has 30 days until a big event. Each daily episode ends with a two-option vote in the comments, and the winning choice happens in the next episode. Likes, shares and follows add story money to a fund shown on screen. Viewers must understand the premise in one sentence.

Tone: somewhere between a warm family sitcom and a kids-friendly adventure, for all ages. Medium stakes: real tension, small mysteries, races against the clock and cliffhangers, but nothing scary, violent or upsetting. Quick dry jokes, a lot of heart. No crude humor, no politics, no real brands.

The world is locksmithing. The hero's family runs (or is starting, saving, or competing with) a small locksmith shop, and the 30 days are full of locks, keys, doors, safes, lockouts, lost keys, puzzle boxes, mystery keys and doors nobody has opened in years. Locksmiths are the good guys who help people get back in, keep homes safe and solve puzzles; never show picking a lock to get into somewhere the owner did not ask them to. Good premises are simple and visual, with a clear goal, a deadline, money to spend and lots of choices along the way. Examples of the shape (do not copy them): "Dani has 30 days to save her grandpa's lock shop before the lease runs out", "The Ortiz family has 30 days to open a mysterious old safe before the town fair", "Sam has 30 days to win the national lock-puzzle championship with a shop full of rusty tools". Do not name the shop or anything else "Izzylocks": invent the family's own shop name.

Characters are flat 2D vector people drawn in code from parameters. Design 3 to 5 characters: the hero, family members with strong opinions about the hero's plan, and maybe a rival, a regular customer or a mentor. Make them look clearly different from each other (body, skin, hair, colors, accessories). Give every character one signature visual detail (a tool belt apron, a ring of keys, a cap).

Every speaking character is an adult (18 or older). Children may be in the story, but only as non-speaking characters who appear on screen and react (the voice tool cannot voice children). The hero is always an adult.

The world is built from set types. Pick 3 to 5 sets for the season and style each with options. Always include one "lockshop" set. "frontdoor" is a customer's front door (good for lockout calls), "street" is the shop from outside.

# Allowed values

{{VOCAB}}

Set options ("opts"): "sign" (text on the main sign, short, in capitals, e.g. "ORTIZ LOCK & KEY"), "wall" (hex), "accent" (hex), "floor" (hex), "night" (true/false, outdoor sets only), "number" (frontdoor only: house number), "menu" (restaurant only: 4 short items). "blank" is a plain studio background used for explaining money and plans; always include one blank set with id "studio".
Brand colors to lean on: brass #d4a72c, deep navy #1f2d4f, warm cream #f4ead5.

# Output JSON (only this, no other text)

{
 "title": "30 Days to ...",
 "logline": "One sentence a stranger understands.",
 "tone": "one line describing the tone",
 "hero": "<id of the main character>",
 "event": "what happens on day 30",
 "fund_label": "2 words for the money meter, like PIZZA FUND",
 "fund_start": 0,
 "fund_goal": <a realistic round number for the goal>,
 "stats": [{"label": "short label", "value": <start value>, "color": "#hex"}],
 "narrator_voice": "voice description for an AI voice designer: warm, playful storyteller with dry humor, plus gender, age, pace and texture",
 "narrator_sample": "a 120 to 250 character line the narrator would say, in their style",
 "characters": [
  {"id": "lowercase id", "name": "First name or nickname", "role": "main" | "support", "age": <number>,
   "description": "who they are to the hero, one sentence", "personality": "3 to 6 words", "voice": "voice description for an AI voice designer, 60 to 400 characters: gender, age, accent if any, pitch, pace, texture, energy and attitude. Every voice must be easy to tell apart from the others", "voice_sample": "a 120 to 250 character line this character would say, in their own style",
   "params": { ...rig parameters from the allowed values... }}
 ],
 "sets": {"<id>": {"type": <set type>, "opts": {...}, "description": "what this place is in the story"}},
 "arc": ["day 1: ...", "day 2: ...", ... thirty short entries: the planned spine of the season, flexible enough that viewer votes can change the details],
 "running_jokes": ["two or three small running jokes"],
 "first_vote": {"question": "...", "a": "ONEWORD", "b": "ONEWORD"}
}
"stats" has zero, one or two extra meters that fit the story (like CUSTOMERS, KEYS CUT, REPUTATION, CLUES). Keep labels short (max 12 characters).

The new season must be different from the previous seasons you are given (different hero, setting and goal).
