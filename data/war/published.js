/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-10T0044__yemen-202612100044.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-10T00:44:05+00:00",
   "window": {
    "from": "2026-12-09T00:44:05+00:00",
    "to": "2026-12-10T00:44:05+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612100044"
   },
   "summary": "העימות בין החות'ים לערב הסעודית מחריף עם פגיעה ישירה במגדל מרכזי בריאד ופציעת אזרחים, לצד תקיפות נגד של מטוסי קרב סעודיים בתימן. בתוך תימן עצמה נמשכת לחימה עצימה בין כוחות הממשלה לחות'ים הכוללת חילופי אש ארטילריים ופגיעה באזרחים. התקיפות החות'יות מתמקדות ביצירת הד תודעתי ופגיעה בסמלי עושר ומוקדים מסחריים סעודיים.",
   "fronts": [
    {
     "name": "חזית תימן - ערב הסעודית",
     "status": "הסלמה בתקיפות כטב\"מים וטילים לעבר מטרות בבירה ריאד ותקיפות אוויריות סעודיות בתימן"
    },
    {
     "name": "חזית פנים-תימן",
     "status": "קרבות פעילים, תקיפות צבא תימן נגד מוצבי החות'ים וירי ארטילרי במחוז תעז"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12100044-01",
     "title": "פגיעת טיל וכטב\"ם במגדל הממלכה בריאד ופציעת 13 בני אדם",
     "summary": "שיגור של תנועת החות'ים מתימן פגע בגורד השחקים מגדל הממלכה בבירת סעודיה לאחר אזהרות מוקדמות ודרישת פינוי. הפגיעה גרמה לנזק מבני כבד ולפציעתם של לפחות 13 בני אדם.",
     "axis": "תימן - ערב הסעודית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T22:59:49+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-08T22:59:49+00:00",
     "last_update_at": "2026-12-09T19:00:14+00:00",
     "what_is_not_verified": "סוג החימוש המדויק (טיל בליסטי, כטב\"ם או קליע אחר) ומידת הנזק המבני המדויקת למגדל.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/09/houthi-strike-kingdom-tower-latest-attack-riyadh-saudi-arabia",
       "published_at": "2026-12-09T19:00:14+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-skyscraper-hit-houthi-strike-least-13-wounded",
       "published_at": "2026-12-09T18:39:48+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/houthis-strike-landmark-tower-saudi-capital-injuring-13",
       "published_at": "2026-12-09T18:30:34+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135032",
       "published_at": "2026-12-09T11:35:27+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/video/20261209-houthis-strike-iconic-saudi-skyscraper-second-hit-in-less-than-a-week",
       "published_at": "2026-12-09T11:14:25+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cr782q4gv2glo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-09T10:33:42+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-strike-kingdom-tower-riyadh-wounding-13-people",
       "published_at": "2026-12-09T08:50:09+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135006",
       "published_at": "2026-12-09T06:23:08+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95284",
       "published_at": "2026-12-09T03:31:28+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50291",
       "published_at": "2026-12-08T22:59:49+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, ערב הסעודית",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "YEMEN-12100044-02",
     "title": "תקיפות אוויריות סעודיות בשטח תימן",
     "summary": "מטוסי חיל האוויר של ערב הסעודית ביצעו תקיפות של מטרות בתימן.",
     "axis": "ערב הסעודית - תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T01:14:40+00:00",
     "last_update_at": "2026-12-09T01:14:40+00:00",
     "what_is_not_verified": "מיקומי היעדים שהותקפו בתימן, זהות הנפגעים והיקף הנזק.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50292",
       "published_at": "2026-12-09T01:14:40+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12100044-03",
     "title": "מבצעי סיכול ותקיפות של צבא תימן נגד החות'ים",
     "summary": "הכוחות המזוינים של ממשלת תימן ביצעו 675 פעולות פגיעה בעמדות של החות'ים, ונטען כי נוטרלו 77 מפקדים ופעילים בארגון.",
     "axis": "פנים-תימן",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-09T15:18:46+00:00",
     "last_update_at": "2026-12-09T15:18:46+00:00",
     "what_is_not_verified": "אימות בלתי תלוי של מספר התקיפות ומספר הנפגעים מקרב החות'ים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_bff11508129d09d2",
       "url": "https://www.sabanew.net/viewstory/157433",
       "published_at": "2026-12-09T15:18:46+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12100044-04",
     "title": "פציעת ילד מירי ארטילרי של החות'ים מדרום לתעז",
     "summary": "פגזי ארטילריה שנורו על ידי פעילי החות'ים פגעו באזור דרום תעז וגרמו לפציעתו של ילד.",
     "axis": "פנים-תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T15:41:53+00:00",
     "last_update_at": "2026-12-09T15:41:53+00:00",
     "what_is_not_verified": "פרטי הפציעה והמיקום המדויק דרומית לעיר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_3d8c385176f8baf9",
       "url": "https://www.sabanew.net/viewstory/157440",
       "published_at": "2026-12-09T15:41:53+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      }
     ]
    },
    {
     "id": "YEMEN-12100044-05",
     "title": "הפצת תיעודים כוזבים סביב התקיפות בריאד",
     "summary": "במקביל להסלמת הפגיעות בסעודיה הופצו סרטונים מטעים ברשתות החברתיות, בהם סרטוני בינה מלאכותית ותמונות עבר ששימשו להגזמה או להמעטה בנזקי הפגיעות.",
     "axis": "ערב הסעודית - תימן",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-09T20:24:03+00:00",
     "last_update_at": "2026-12-09T20:24:03+00:00",
     "what_is_not_verified": "זהות הגורמים המפיצים את הסרטונים המזויפים ומניעיהם המדויקים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/tv-shows/truth-or-fake/20261209-houthi-strikes-on-saudi-arabia-fake-videos-of-real-attacks-go-viral",
       "published_at": "2026-12-09T20:24:03+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, ערב הסעודית",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    }
   ],
   "not_verified": [
    "סוגי אמצעי הלחימה שפגעו במגדל הממלכה (טיל בליסטי, כטב\"ם או קליע אחר)",
    "מספר הנפגעים המדויק בקרב החות'ים בתקיפות צבא תימן",
    "יעדי התקיפה המדויקים של מטוסי חיל האוויר הסעודי בשטח תימן"
   ],
   "map": {
    "confidence": "low",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "דולר/שקל",
     "value": 3.2767,
     "unit": "ILS",
     "change_pct": 0.23,
     "source_id": "src_ecb",
     "as_of": "2026-12-09T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים",
     "declared": [
      "הגדרת מגדל הממלכה כמטרה לגיטימית ופרסום קריאה מוקדמת לפינויו"
     ],
     "inferred": [
      "ערעור תחושת הביטחון בערב הסעודית באמצעות פגיעה בסמלים כלכליים ומסחריים בולטים",
      "השגת אפקט תודעתי נרחב בעלות צבאית נמוכה"
     ],
     "forecast": [
      "המשך ניסיונות תקיפה לעבר מגדלים ומרכזים עסקיים בערים מרכזיות בסעודיה"
     ]
    },
    {
     "actor": "ערב הסעודית",
     "declared": [
      "הודעה על תחילת עבודות תיקון במגדל הממלכה ושמירה על ביטחון המדינה"
     ],
     "inferred": [
      "בלימת ההסלמה החות'ית באמצעות תקיפות תגמול אוויריות בתימן",
      "צמצום הנזק הכלכלי והתדמיתי של הפגיעות בבירה"
     ],
     "forecast": [
      "הגברת ההגנה האווירית סביב הבירה ריאד והמשך הפצצות יעדים בתימן"
     ]
    },
    {
     "actor": "צבא תימן (ממשלת תימן)",
     "declared": [
      "פגיעה מסיבית במערכי החות'ים ונטרול מפקדיהם ופעיליהם"
     ],
     "inferred": [
      "הפעלת לחץ צבאי קרקעי וארטילרי לכרסום ביכולות החות'ים במוקדי החיכוך"
     ],
     "forecast": [
      "המשך פעולות הסיכול והלחימה באזורי העימות כמו תעז"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/houthis-strike-landmark-tower-saudi-capital-injuring-13",
     "accessed_at": "2026-12-10T00:44:05+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cr782q4gv2glo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-10T00:44:05+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/tv-shows/truth-or-fake/20261209-houthi-strikes-on-saudi-arabia-fake-videos-of-real-attacks-go-viral",
     "accessed_at": "2026-12-10T00:44:05+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/09/houthi-strike-kingdom-tower-latest-attack-riyadh-saudi-arabia",
     "accessed_at": "2026-12-10T00:44:05+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-skyscraper-hit-houthi-strike-least-13-wounded",
     "accessed_at": "2026-12-10T00:44:05+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/houthis-strike-kingdom-tower-riyadh-wounding-13-people",
     "accessed_at": "2026-12-10T00:44:05+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/157440",
     "accessed_at": "2026-12-10T00:44:05+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135006",
     "accessed_at": "2026-12-10T00:44:05+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50292",
     "accessed_at": "2026-12-10T00:44:05+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95284",
     "accessed_at": "2026-12-10T00:44:05+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-09T03:42:17+00:00",
  "changes": {
   "YEMEN-12100044-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "אזהרת פינוי שפרסמו החות'ים למגדל קינגדום בריאד",
    "score": 1.0
   },
   "YEMEN-12100044-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "תקיפות אוויריות של סעודיה בתימן",
    "score": 1.0
   },
   "YEMEN-12100044-03": {
    "kind": "new"
   },
   "YEMEN-12100044-04": {
    "kind": "new"
   },
   "YEMEN-12100044-05": {
    "kind": "possible",
    "prev": "פגיעת טיל בליסטי במגדל קינגדום בריאד",
    "score": 0.633
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-10T0040__iran-202612100040.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-10T00:40:30+00:00",
   "window": {
    "from": "2026-12-09T00:40:30+00:00",
    "to": "2026-12-10T00:40:30+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612100040"
   },
   "summary": "העימות בין איראן לבין ארצות הברית וישראל מתאפיין בלחץ כלכלי ומצור אמריקאי כבד שמובילים לשיבושים פנימיים נרחבים באיראן, לצד איומים הדדיים בהמשך תקיפות ישירות ופגיעה באתרי גרעין. במקביל, שלוחותיה של איראן בתימן ובעיראק ממשיכות בפעילותן המלחמתית והפוליטית, לרבות פגיעות במטרות במדינות המפרץ והתנגדות לפירוק מנשקן. במקביל, גובר החשש משימוש באמצעים בלתי קונבנציונליים ומחיכוך ימי מתמשך במצרי הורמוז.",
   "fronts": [
    {
     "name": "חזית ארצות הברית - איראן",
     "status": "מצור כלכלי ואנרגטי מתמשך, תקיפות על מתקני תשתית ואיומים בהרחבת הפגיעה לאתרי גרעין"
    },
    {
     "name": "חזית המפרץ ומצרי הורמוז",
     "status": "פגיעות במכליות נפט, עימותים ימיים ושיגורי טילים של החות'ים לעבר יעדים עירוניים בסעודיה"
    },
    {
     "name": "חזית עיראק",
     "status": "מאבקי שליטה בין ממשלת בגדאד למיליציות הנתמכות בידי איראן המסרבות להתפרק מנשקן"
    },
    {
     "name": "חזית ישראל - איראן ושלוחותיה",
     "status": "כוננות הדדית מפני חידוש פעולות התקפיות ישירות והערכות מודיעיניות על ניסיונות פיגוע בלתי קונבנציונליים"
    }
   ],
   "events": [
    {
     "id": "IRAN-12100040-01",
     "title": "נשיא ארצות הברית רומז על אפשרות לתקיפת אתר נוסף באיראן ומצהיר שלא יאפשר לה נשק גרעיני",
     "summary": "דונלד טראמפ הצהיר כי ייתכן שארצות הברית תתקוף אתר בשם הר פיקאקס באיראן לאחר שפגעה באתרים קודמים, והבטיח כי איראן לא תשיג נשק גרעיני.",
     "axis": "ארצות הברית - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T23:00:48+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T23:00:48+00:00",
     "last_update_at": "2026-12-09T23:39:16+00:00",
     "what_is_not_verified": "האם אכן קיימת כוונה מבצעית מיידית לתקוף את האתר המדובר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/trump-says-us-perhaps-attack-irans-pickaxe-mountain",
       "published_at": "2026-12-09T23:39:16+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/usa/article/22033951",
       "published_at": "2026-12-09T23:00:48+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12100040-02",
     "title": "מזכיר המדינה של ארצות הברית מצהיר על המשך הלחץ הכלכלי על איראן",
     "summary": "מרקו רוביו הודיע כי המצור והלחץ הכלכלי נגד טהראן יימשכו בעתיד הנראה לעין במטרה למנוע ממנה יכולת לשלם לכוחות הביטחון שלה, וטען כי ארצות הברית מגנה על תנועת הנפט במצרי הורמוז.",
     "axis": "ארצות הברית - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T21:11:43+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-09T21:11:43+00:00",
     "last_update_at": "2026-12-10T00:00:00+00:00",
     "what_is_not_verified": "ההשפעה המדויקת של הלחץ הכלכלי על יכולת התשלום של כוחות הביטחון באיראן",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/10/iran-war-live-rubio-says-economic-pressure-against-iran-will-continue?traffic_source=rss",
       "published_at": "2026-12-10T00:00:00+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iranian-oil-chief-dismisses-us-remarks-irans-oil-fantasies",
       "published_at": "2026-12-09T22:13:18+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/rubio-says-us-pressure-will-leave-iran-unable-pay-its-security-forces",
       "published_at": "2026-12-09T21:11:43+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12100040-03",
     "title": "חיל הים של משמרות המהפכה מדווח על התלקחות שתי מכליות נפט במזרח מצרי הורמוז",
     "summary": "לפי הודעת משמרות המהפכה, שתי מכליות נפט שהפרו נהלים עלו באש בעת ביצוע העברת נפט גולמי בין ספינות ממזרח למצר הורמוז.",
     "axis": "איראן - המפרץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T16:46:40+00:00",
     "last_update_at": "2026-12-09T16:46:40+00:00",
     "what_is_not_verified": "זהות המכליות והסיבה המדויקת להתלקחות והאם הייתה זו תקיפה ישירה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_78d6275793643312",
       "url": "https://en.irna.ir/news/86345766/Two-tankers-explode-during-crude-oil-transfer-east-of-Hormuz",
       "published_at": "2026-12-09T16:46:40+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12100040-04",
     "title": "השבתת מוסדות ומחסור באנרגיה באיראן בעקבות המלחמה והמצור",
     "summary": "באיראן הוכרזו סגירת בתי ספר, אוניברסיטאות ומשרדי ממשלה ברחבי המדינה במטרה לחסוך בדלק ואנרגיה, על רקע פגיעה בתשתיות גז, סנקציות ומצור כלכלי מצד ארצות הברית.",
     "axis": "ארצות הברית - איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-09T10:35:53+00:00",
     "last_update_at": "2026-12-09T20:38:57+00:00",
     "what_is_not_verified": "היקף הנזק המדויק למתקני הגז האיראניים מתקיפות אמריקאיות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612093376",
       "published_at": "2026-12-09T20:38:57+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cm04w2vdw7d0o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-09T12:49:43+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/09/iran-shuts-government-offices-businesses-to-conserve-fuel-as-us-israel-war-strains-energy-supplies",
       "published_at": "2026-12-09T12:32:30+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/09/people-in-iran-how-are-you-affected-by-soaring-costs",
       "published_at": "2026-12-09T10:35:53+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12100040-05",
     "title": "שיגור טיל חות'י לעבר מגדל בריאד ופציעת אזרחים",
     "summary": "טיל או קליע ששוגר על ידי החות'ים מתימן פגע במגדל קינגדום בריאד וגרם לפציעתם של שלושה עשר בני אדם ולנזק למבנה.",
     "axis": "שלוחות איראן - המפרץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T10:33:42+00:00",
     "last_update_at": "2026-12-09T19:00:14+00:00",
     "what_is_not_verified": "סוג החימוש המדויק שפגע במבנה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/09/houthi-strike-kingdom-tower-latest-attack-riyadh-saudi-arabia",
       "published_at": "2026-12-09T19:00:14+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/video/20261209-houthis-strike-iconic-saudi-skyscraper-second-hit-in-less-than-a-week",
       "published_at": "2026-12-09T11:14:25+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cr782q4gv2glo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-09T10:33:42+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, ערב הסעודית",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "IRAN-12100040-06",
     "title": "התנגדות בעיראק לפירוק מיליציות הנתמכות בידי איראן",
     "summary": "מאמצי הממשל בבגדאד לפרק מנשקן מיליציות חמושות נתקלו בקשיים, ודווח על פשרה זמנית המאפשרת לגדודי חזבאללה להישאר במעוזם מדרום לבירה.",
     "axis": "שלוחות איראן - עיראק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-09T18:34:12+00:00",
     "last_update_at": "2026-12-09T23:38:20+00:00",
     "what_is_not_verified": "קיומה של פשרה מול המיליציות, לאור הכחשות הממשלה העיראקית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612094498",
       "published_at": "2026-12-09T23:38:20+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/how-iran-seeking-preserve-iraq-foothold-baghdad-asserts-control",
       "published_at": "2026-12-09T18:34:12+00:00"
      }
     ],
     "places": [
      {
       "name": "בגדאד, עיראק",
       "lat": 33.3062,
       "lon": 44.3872
      }
     ]
    },
    {
     "id": "IRAN-12100040-07",
     "title": "קונגרס ארצות הברית הסיר סעיף לשילוב אלמנטים צבאיים בין ארצות הברית לישראל",
     "summary": "הנוסח המעודכן של חוק תקציב הביטחון בארצות הברית ביטל תוכנית להעמקת השילוב המבצעי והמודיעיני עם ישראל בתוך הפנטגון, על רקע המלחמה והביקורת הציבורית.",
     "axis": "ארצות הברית - ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T21:38:48+00:00",
     "last_update_at": "2026-12-09T21:38:48+00:00",
     "what_is_not_verified": "הנוסח הסופי שיאושר בחקיקה טרם אישורו המלא",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/news/congress-drops-plan-to-merge-us-and-israeli-military-elements-caveats",
       "published_at": "2026-12-09T21:38:48+00:00"
      }
     ],
     "places": [
      {
       "name": "ארלינגטון, וירג'יניה, ארצות הברית",
       "lat": 38.8769,
       "lon": -77.0893
      }
     ]
    },
    {
     "id": "IRAN-12100040-08",
     "title": "אזהרות מודיעין בארצות הברית ובישראל מפני איומים בלתי קונבנציונליים מצד איראן",
     "summary": "ראשי קהילת המודיעין בארצות הברית ציינו כי ישנו מעקב מדויק אחר תוכניות הגרעין והנשק של איראן, בעוד מידע מודיעיני מצביע על בחינת אפשרויות לאמצעים כימיים ורדיולוגיים נגד בכירים אמריקאים וישראל.",
     "axis": "ארצות הברית - ישראל - איראן",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-05T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-09T19:59:32+00:00",
     "last_update_at": "2026-12-09T19:59:32+00:00",
     "what_is_not_verified": "היקף התוכניות המעשיות וההיתכנות של שימוש בנשק בלתי קונבנציונלי בפועל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_fdd",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.fdd.org/analysis/policy-briefs/congress-should-not-restrict-trumps-ability-to-act-against-irans-proliferation-activities/",
       "published_at": "2026-12-09T19:59:32+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענות על התקדמות איראן בפיתוח נשק ביולוגי או תוכניות להטמנת חומרי חבלה כימיים בארצות הברית",
    "הדיווחים על פשרה סודית בין ממשלת עיראק לגדודי חזבאללה בדבר השארת מעוזם",
    "סיבת הפיצוץ והאחריות לפגיעה במכליות הנפט במצר הורמוז",
    "מספרי הנפגעים הכוללים במלחמה בין ארצות הברית וישראל לאיראן שהוזכרו בדיווחים"
   ],
   "map": {
    "confidence": "medium",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "דולר/שקל",
     "value": 3.2767,
     "unit": "ILS",
     "change_pct": 0.23,
     "source_id": "src_ecb",
     "as_of": "2026-12-09T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ארצות הברית",
     "declared": [
      "מניעת השגת נשק גרעיני בידי איראן בכל תנאי",
      "המשך המצור והלחץ הכלכלי לייבוש מקורות המימון של מנגנוני הביטחון האיראניים",
      "הבטחת חופש השיט הבינלאומי במצרי הורמוז"
     ],
     "inferred": [
      "הכנעת המשטר בטהראן והבאתו לוויתורים אסטרטגיים בלי להיגרר להסלמה קרקעית רחבה",
      "הרתעת שלוחות איראן באזור ומניעת התבססותן מחדש"
     ],
     "forecast": [
      "החרפת הסנקציות והפעולות הימיות לאכיפת המצור",
      "המשך בחינת תקיפות נקודתיות כנגד מתקנים אסטרטגיים ומתקני אנרגיה באיראן"
     ]
    },
    {
     "actor": "איראן",
     "declared": [
      "הכחשת השפעת הלחץ האמריקאי והצגת דברי וושינגטון כהתרברבות חסרת שחר",
      "שימור הזכות לפיתוח תוכניותיה והתנגדות למצור ולניסיונות לפרק את שלוחותיה מנשקן"
     ],
     "inferred": [
      "שרידות שלטונית תחת מצור אנרגטי וכלכלי חמור באמצעות קיצוב משאבים פנימי",
      "שימור מנופי לחץ אזוריים דרך שליטה במצרי הורמוז והפעלת שלוחות בעיראק ובתימן",
      "שיקום ושימור חשאי של רכיבי הגרעין והיכולות האסטרטגיות"
     ],
     "forecast": [
      "המשך החרפת הקשיים הכלכליים והאנרגטיים הפנימיים במדינה במהלך החורף",
      "הגברת הפעילות הא-סימטרית בזירה הימית ושימוש בשלוחות אזוריות לגביית מחיר מיריביה"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "הפלת המשטר בטהראן ומניעת התעצמותו הגרעינית והאזורית"
     ],
     "inferred": [
      "שימור התיאום הביטחוני עם ארצות הברית תוך דחיפה לפעולות צבאיות נגד מתקני הגרעין באיראן",
      "בלימת איומי שלוחות איראן בסוריה, בלבנון וברחבי המזרח התיכון"
     ],
     "forecast": [
      "היערכות לפעולות מנע מודיעיניות וסיכוליות כנגד איומים לא קונבנציונליים ומוקדי כוח איראניים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2026/12/10/iran-war-live-rubio-says-economic-pressure-against-iran-will-continue?traffic_source=rss",
     "accessed_at": "2026-12-10T00:40:30+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/how-iran-seeking-preserve-iraq-foothold-baghdad-asserts-control",
     "accessed_at": "2026-12-10T00:40:30+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cr782q4gv2glo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-10T00:40:30+00:00"
    },
    {
     "source_id": "src_fdd",
     "url": "https://www.fdd.org/analysis/policy-briefs/congress-should-not-restrict-trumps-ability-to-act-against-irans-proliferation-activities/",
     "accessed_at": "2026-12-10T00:40:30+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/video/20261209-houthis-strike-iconic-saudi-skyscraper-second-hit-in-less-than-a-week",
     "accessed_at": "2026-12-10T00:40:30+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/09/houthi-strike-kingdom-tower-latest-attack-riyadh-saudi-arabia",
     "accessed_at": "2026-12-10T00:40:30+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612094498",
     "accessed_at": "2026-12-10T00:40:30+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86345766/Two-tankers-explode-during-crude-oil-transfer-east-of-Hormuz",
     "accessed_at": "2026-12-10T00:40:30+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/usa/article/22033951",
     "accessed_at": "2026-12-10T00:40:30+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/news/congress-drops-plan-to-merge-us-and-israeli-military-elements-caveats",
     "accessed_at": "2026-12-10T00:40:30+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-09T03:40:32+00:00",
  "changes": {
   "IRAN-12100040-01": {
    "kind": "new"
   },
   "IRAN-12100040-02": {
    "kind": "new"
   },
   "IRAN-12100040-03": {
    "kind": "new"
   },
   "IRAN-12100040-04": {
    "kind": "possible",
    "prev": "השבתת מערכות באיראן עקב מצוקת דלק",
    "score": 0.467
   },
   "IRAN-12100040-05": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "פגיעת קליע במגדל ממלכתי בערים סעודיות",
    "score": 1.0
   },
   "IRAN-12100040-06": {
    "kind": "new"
   },
   "IRAN-12100040-07": {
    "kind": "new"
   },
   "IRAN-12100040-08": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-10T0042__ukraine-202612100042.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-10T00:42:21+00:00",
   "window": {
    "from": "2026-12-09T00:42:21+00:00",
    "to": "2026-12-10T00:42:21+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612100042"
   },
   "summary": "צבא רוסיה ממשיך במסע תקיפות אווירי אינטנסיבי נגד תשתיות אנרגיה, מטרות אזרחיות ומרכזים עירוניים באוקראינה לקראת החורף. בקווי העימות היבשתיים הלחימה מאופיינת בניסיונות הסתננות והפעלת לחץ מקומי ללא הכרעה או תזוזה רחבה, לצד תקיפות עומק אוקראיניות נגד מטרות ברוסיה. במקביל גובר המתח הדיפלומטי בין קייב לוושינגטון סביב המשך אספקת הנשק והעמדות לקראת מגעים מדיניים עתידיים.",
   "fronts": [
    {
     "name": "חזית זפוריז'יה",
     "status": "קו המגע יציב ברובו, הרוסים מפעילים לחץ באמצעות חוליות רגלים קטנות ותקיפות מהאוויר ללא פריצה ממשית"
    },
    {
     "name": "חזית דונצק (סלוביאנסק)",
     "status": "תקיפות אוויריות כבדות והפצצות של יעדים בעומק הטקטי"
    },
    {
     "name": "העורף ותשתיות האנרגיה באוקראינה",
     "status": "מערכה רוסית מתמשכת באמצעות טילים וכטבמים נגד תחנות כוח ואספקת חשמל עירונית"
    },
    {
     "name": "עומק העורף הרוסי (רוסטוב ומוסקבה)",
     "status": "שיגור טילים אוקראיניים למטרות תעשייתיות לצד דריכות ביטחונית גבוהה"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12100042-01",
     "title": "פגיעה רוסית במרכז מסחרי ובמבני מגורים בצ'רניהיב",
     "summary": "מתקפה רוסית פגעה במבנה מסחרי ובמבני מגורים במרכז העיר, גרמה לפציעתם של עשרים ושניים בני אדם בהם שבעה ילדים, ולנזק כבד.",
     "axis": "חזית הצפון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T20:37:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T20:37:00+00:00",
     "last_update_at": "2026-12-09T20:37:00+00:00",
     "what_is_not_verified": "מספר הלכודים שנותרו תחת ההריסות אינו סופי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/09/8066967/",
       "published_at": "2026-12-09T20:37:00+00:00"
      }
     ],
     "places": [
      {
       "name": "צ'רניהיב, אוקראינה",
       "lat": 51.4941,
       "lon": 31.2943
      }
     ]
    },
    {
     "id": "UKRAINE-12100042-02",
     "title": "תקיפה אווירית על מבני מגורים בסלוביאנסק",
     "summary": "הטלת פצצות אוויר מסוג פאב-250 גרמה להרס של לפחות חמישים בתים, למותו של אדם אחד ולפציעת שניים נוספים.",
     "axis": "חזית דונצק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T17:27:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T17:27:00+00:00",
     "last_update_at": "2026-12-09T17:27:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4193508-russian-fab-strikes-damage-50-buildings-in-sloviansk-killing-one-and-injuring-several.html",
       "published_at": "2026-12-09T17:27:00+00:00"
      }
     ],
     "places": [
      {
       "name": "סלוביאנסק, אוקראינה",
       "lat": 48.8523,
       "lon": 37.6058
      }
     ]
    },
    {
     "id": "UKRAINE-12100042-03",
     "title": "פגיעת טילים אוקראיניים במפעל בטגנרוג שברוסיה",
     "summary": "טילים אוקראיניים פגעו במפעל בעיר טגנרוג במחוז רוסטוב במהלך משמרת הבוקר, ודווח על נפגעים בנפש.",
     "axis": "העורף הרוסי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T11:50:57+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T11:50:57+00:00",
     "last_update_at": "2026-12-09T11:50:57+00:00",
     "what_is_not_verified": "זהות המפעל ומספר ההרוגים המדויק אינם מפורטים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50298",
       "published_at": "2026-12-09T11:50:57+00:00"
      }
     ],
     "places": [
      {
       "name": "טגנרוג, רוסיה",
       "lat": 47.2155,
       "lon": 38.9284
      }
     ]
    },
    {
     "id": "UKRAINE-12100042-04",
     "title": "מתקפות רוסיות על מתקני אנרגיה במספר מחוזות",
     "summary": "פגיעות רוסיות בתשתיות חשמל גרמו לניתוקי אספקה נרחבים בערים דניפרו וצ'רניהיב ופגעו במתקנים במחוזות נוספים לקראת החורף.",
     "axis": "העורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T01:19:07+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-09T01:19:07+00:00",
     "last_update_at": "2026-12-09T05:00:04+00:00",
     "what_is_not_verified": "היקף הנזק המלא לרשתות החשמל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/09/ukrainian-town-facing-freezing-winter-after-repeated-strikes-on-power-plant",
       "published_at": "2026-12-09T05:00:04+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/09/ukraine-war-briefing-public-morale-russia-winter-strikes",
       "published_at": "2026-12-09T01:19:07+00:00"
      }
     ],
     "places": [
      {
       "name": "דניפרו, אוקראינה",
       "lat": 51.5567,
       "lon": 30.6122
      },
      {
       "name": "אוקראינקה, אוקראינה",
       "lat": 50.1537,
       "lon": 30.7421
      }
     ]
    },
    {
     "id": "UKRAINE-12100042-05",
     "title": "ביקור חשאי של ראש הבולשת הפדרלית של ארצות הברית במוסקבה",
     "summary": "ראש הבולשת הפדרלית האמריקאית קיים ביקור בלתי מוצהר במוסקבה ונפגש עם ראש שירות הביטחון הרוסי, כאשר במקביל התבקשה קייב להימנע מתקיפות בעיר.",
     "axis": "ערוצים דיפלומטיים ומודיעיניים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-06T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T18:10:00+00:00",
     "last_update_at": "2026-12-09T19:38:51+00:00",
     "what_is_not_verified": "המטרות הרשמיות של השיחות ותוכנן המדויק",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/us-asked-ukraine-not-to-strike-moscow-during-fbi-director-kash-patels-unannounced-visit-to-moscow/",
       "published_at": "2026-12-09T19:38:51+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/09/fbi-director-kash-patel-made-a-secret-trip-to-moscow-and-met-the-head-of-russia-s-fsb-security-service-alexander-bortnikov-axios-reports",
       "published_at": "2026-12-09T18:58:46+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/09/8066974/",
       "published_at": "2026-12-09T18:10:00+00:00"
      }
     ],
     "places": [
      {
       "name": "מוסקבה, רוסיה",
       "lat": 55.7505,
       "lon": 37.6175
      }
     ]
    },
    {
     "id": "UKRAINE-12100042-06",
     "title": "תיאום עמדות לקראת משא ומתן בין אוקראינה, ארצות הברית ואירופה",
     "summary": "נציגי הממשל האוקראיני סיכמו עם גורמים אמריקאיים ואירופיים עמדות משותפות לקראת שיחות, הכוללות ערבויות ביטחוניות ותוכניות שיקום כלכלי.",
     "axis": "משא ומתן מדיני",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T17:10:54+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-09T17:10:54+00:00",
     "last_update_at": "2026-12-09T18:59:00+00:00",
     "what_is_not_verified": "מועד ומיקום סבב השיחות הבא אינם מוגדרים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-polytics/4193541-ukraine-us-and-european-partners-agree-on-positions-for-further-talks-umerov-says.html",
       "published_at": "2026-12-09T18:59:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/live/2026/dec/09/europe-ukraine-russia-trump-zelenskyy-us-germany-merz-afd-sweden-latest-news-updates",
       "published_at": "2026-12-09T17:10:54+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12100042-07",
     "title": "הכחשת טענות להתקדמות רוסית לעבר העיר זפוריז'יה",
     "summary": "פיקוד דרום בצבא אוקראינה הודיע כי קו המגע באזור יציב, וכי הכוחות הרוסיים משתמשים בחוליות הסתננות קטנות ללא יכולת פריצה משמעותית לעבר בירת המחוז.",
     "axis": "חזית זפוריז'יה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T12:55:03+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-09T12:55:03+00:00",
     "last_update_at": "2026-12-09T17:51:00+00:00",
     "what_is_not_verified": "מידת השליטה המדויקת בנקודות מגע מבודדות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/09/8066973/",
       "published_at": "2026-12-09T17:51:00+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/h1ghholl7l",
       "published_at": "2026-12-09T12:55:03+00:00"
      }
     ],
     "places": [
      {
       "name": "זפוריז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      }
     ]
    },
    {
     "id": "UKRAINE-12100042-08",
     "title": "החרפת חילופי ההאשמות בין ההנהגה האמריקאית לאוקראינית סביב הסיוע",
     "summary": "שר החוץ האמריקאי מתח ביקורת פומבית על נשיא אוקראינה ודרש הכרת תודה, בעוד נשיא אוקראינה הביע חשש מהפסקת התמיכה ומהעדר רצון בניצחון ארצו.",
     "axis": "יחסי חוץ וסיוע צבאי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T12:55:03+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-09T12:55:03+00:00",
     "last_update_at": "2026-12-09T21:19:15+00:00",
     "what_is_not_verified": "האם טיוטת התזכיר של הפנטגון להפסקת סיוע תיכנס לתוקף",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/rubio-calls-zelensky-ungrateful-for-questioning-trumps-g20-snub/",
       "published_at": "2026-12-09T21:19:15+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/09/8066982/",
       "published_at": "2026-12-09T18:53:00+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135052",
       "published_at": "2026-12-09T18:03:52+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/h1ghholl7l",
       "published_at": "2026-12-09T12:55:03+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענות הצד הרוסי בדבר התקרבות הכוחות למרחק קילומטרים ספורים מהעיר זפוריז'יה",
    "קיומו ויישומו של תזכיר בפנטגון לעצירת הסיוע לאוקראינה ולהסגת כוחות מאירופה",
    "מספר הנפגעים והיקף הנזק המדויק בתקיפת הטילים במפעל בטגנרוג",
    "הדיווחים על התניית שחרורו של העיתונאי היפני ביציאת חברות מסחריות מאוקראינה",
    "היקף הנתונים שנגנבו מחיילים אוקראינים באמצעות תוכנת ריגול"
   ],
   "map": {
    "confidence": "high",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "אירו/דולר",
     "value": 1.088,
     "unit": "USD",
     "change_pct": 0.31,
     "source_id": "src_ecb",
     "as_of": "2026-12-09T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "השגת ערבויות ביטחוניות מוצקות ותמיכה בהגנה אווירית ושיקום",
      "בלימת התקדמות הכוחות הרוסיים בכל החזיתות ושמירה על עצמאות המדינה"
     ],
     "inferred": [
      "הפעלת לחץ דיפלומטי על הממשל האמריקאי כדי למנוע קיצוץ בסיוע הצבאי",
      "שימור מורל האוכלוסייה והלכידות הפנימית מול פגיעה מתמשכת במשק האנרגיה"
     ],
     "forecast": [
      "המשך דרישה עקבית למיירטים ולמערכות הגנה נוכח ההרס במערך החשמל",
      "נכונות מוגבלת לוויתורים טריטוריאליים ללא מסגרת ביטחונית מערבית מחייבת"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "המשך הפעולות הצבאיות עד להשגת היעדים שהוגדרו",
      "שלילת נוכחות צבאית זרה ופירוז המרחב האוקראיני"
     ],
     "inferred": [
      "שבירת כושר העמידה של העורף האוקראיני באמצעות פגיעה שיטתית ברשת החשמל והחימום",
      "ניצול מגעים עקיפים וחילוקי דעות במערב כדי לכרסם בהיקף אספקת הנשק לקייב"
     ],
     "forecast": [
      "הגברת קצב תקיפות הרחפנים והטילים על מרכזי אוכלוסייה ותשתיות בחודשי החורף",
      "המשך ניסיונות תקיפה מקומיים לשיפור עמדות במחוזות המזרח והדרום"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "פעילות להבאת הסכסוך לסיום תוך הכרה בכך שהפתרון אינו מיידי",
      "מתן עדיפות לצרכים הביטחוניים העצמאיים במאגרי מיירטים"
     ],
     "inferred": [
      "שאיפה לכפות על שני הצדדים מסגרת לשיחות תוך שימוש במנוף הסיוע הצבאי",
      "הידוק ערוצי התקשורת החשאית מול מוסקבה למניעת הסלמה בלתי נשלטת"
     ],
     "forecast": [
      "הגברת הלחץ על קייב ליישר קו עם יוזמות משא ומתן",
      "צמצום או התניה של חבילות אספקה חדשות בהתאם למשאבים הקיימים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/live/2026/dec/09/europe-ukraine-russia-trump-zelenskyy-us-germany-merz-afd-sweden-latest-news-updates",
     "accessed_at": "2026-12-10T00:42:21+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/rubio-calls-zelensky-ungrateful-for-questioning-trumps-g20-snub/",
     "accessed_at": "2026-12-10T00:42:21+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/09/fbi-director-kash-patel-made-a-secret-trip-to-moscow-and-met-the-head-of-russia-s-fsb-security-service-alexander-bortnikov-axios-reports",
     "accessed_at": "2026-12-10T00:42:21+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/09/8066982/",
     "accessed_at": "2026-12-10T00:42:21+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135052",
     "accessed_at": "2026-12-10T00:42:21+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50298",
     "accessed_at": "2026-12-10T00:42:21+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-polytics/4193541-ukraine-us-and-european-partners-agree-on-positions-for-further-talks-umerov-says.html",
     "accessed_at": "2026-12-10T00:42:21+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/h1ghholl7l",
     "accessed_at": "2026-12-10T00:42:21+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-09T03:41:40+00:00",
  "changes": {
   "UKRAINE-12100042-01": {
    "kind": "new"
   },
   "UKRAINE-12100042-02": {
    "kind": "new"
   },
   "UKRAINE-12100042-03": {
    "kind": "new"
   },
   "UKRAINE-12100042-04": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "מתקפות אוויריות רוסיות על תשתיות אנרגיה באוקראינה",
    "score": 1.0
   },
   "UKRAINE-12100042-05": {
    "kind": "new"
   },
   "UKRAINE-12100042-06": {
    "kind": "new"
   },
   "UKRAINE-12100042-07": {
    "kind": "new"
   },
   "UKRAINE-12100042-08": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-10T0046__north-202612100046.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-10T00:46:11+00:00",
   "window": {
    "from": "2026-12-09T00:46:11+00:00",
    "to": "2026-12-10T00:46:11+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612100046"
   },
   "summary": "הגזרה הצפונית מתאפיינת בדריכות ביטחונית גבוהה לאורך גבול סוריה, הכוללת פעולות סיכול וירי ארטילרי של צה\"ל לעבר מוקדי תנועה חשודה בדרום המדינה, לצד ניסיונות מתמשכים להברחת אמצעי לחימה מסוריה ללבנון. במקביל נרשמת תסיסה פנימית בלבנון סביב חקירת הברחות נשק וההיערכות לתום מנדט כוח יוניפ\"ל, בעוד גורמים אמריקניים מדווחים על ערוצי שיתוף פעולה חשאיים בין ישראל לסוריה ומקדמים שינוי ביחסים הכלכליים והמדיניים עם השלטון החדש בדמשק.",
   "fronts": [
    {
     "name": "גבול ישראל - סוריה",
     "status": "מתיחות ביטחונית גבוהה, תגבור כוחות צה\"ל, ירי ארטילרי וחיפוש אחר חשודים"
    },
    {
     "name": "גבול סוריה - לבנון",
     "status": "ציר הברחות אמצעי לחימה פעיל עבור חזבאללה ופעילות סיכול של צבא לבנון"
    },
    {
     "name": "דרום לבנון וגבול ישראל - לבנון",
     "status": "דיונים והיערכות לקראת פקיעת מנדט יוניפ\"ל ברקע הסכם הפסקת אש"
    },
    {
     "name": "לבנון פנים",
     "status": "עימותים פוליטיים, מחאות רחוב וחסימות צירים סביב חקירות משלוחי נשק"
    }
   ],
   "events": [
    {
     "id": "NORTH-12100046-01",
     "title": "הקפצת כוחות וירי ארטילרי של צה\"ל בגבול סוריה בעקבות זיהוי חשוד",
     "summary": "כוחות צה\"ל, לרבות מסוק קרב ויחידות עתודה, הוקפצו לגבול סוריה וביצעו ירי ארטילרי לאחר זיהוי תנועה חשודה במרחב הגבול. בדיווחים מסוריה נמסר על פגיעות ארטילריות בסמוך לסכר אל-מנטרה בקוניטרה ובמרחב בית ג'ן, ובמספר יישובים בגולן הוכרזה כוננות ביטחונית.",
     "axis": "ישראל - סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T20:23:02+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-09T20:23:02+00:00",
     "last_update_at": "2026-12-09T22:18:01+00:00",
     "what_is_not_verified": "מהות התנועה שזוהתה והאם התרחשה חדירה בפועל מעבר לגבול",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/israeli-forces-shell-area-near-dam-in-syria-s-quneitra-state-media/4153757",
       "published_at": "2026-12-09T22:18:01+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/israeli-army-fires-indiscriminately-in-southern-syria-sends-reinforcements-to-border/4153751",
       "published_at": "2026-12-09T21:58:56+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383965380",
       "published_at": "2026-12-09T20:57:57+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/hjgvlrdlqg",
       "published_at": "2026-12-09T20:57:42+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1397127",
       "published_at": "2026-12-09T20:57:26+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/defense/article/22033587",
       "published_at": "2026-12-09T20:56:12+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135062",
       "published_at": "2026-12-09T20:46:03+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50315",
       "published_at": "2026-12-09T20:32:01+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95295",
       "published_at": "2026-12-09T20:23:02+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12100046-02",
     "title": "הצהרת מרקו רוביו על שיתוף פעולה חשאי בין סוריה לישראל",
     "summary": "מזכיר המדינה האמריקני הצהיר כי מתקיים שיתוף פעולה שקט וחשאי בין ישראל לסוריה מול איומים הדדיים, והדגיש את שאיפת הממשל האמריקני לקדם הסכמי שלום בין ישראל לסוריה וללבנון.",
     "axis": "ישראל - סוריה - לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T18:46:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T18:46:37+00:00",
     "last_update_at": "2026-12-09T21:54:43+00:00",
     "what_is_not_verified": "פרטי ותחומי שיתוף הפעולה הנטען בין המדינות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50317",
       "published_at": "2026-12-09T21:54:43+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/usa/article/22033290",
       "published_at": "2026-12-09T19:32:25+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135057",
       "published_at": "2026-12-09T19:21:26+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/americas/us-claims-syria-israel-have-quietly-cooperated-pushes-for-peace-deals/4153591",
       "published_at": "2026-12-09T18:58:05+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/rubio-cites-cooperation-between-syria-and-israel",
       "published_at": "2026-12-09T18:46:37+00:00"
      }
     ],
     "places": [
      {
       "name": "וושינגטון, ארצות הברית",
       "lat": 38.8951,
       "lon": -77.0364
      }
     ]
    },
    {
     "id": "NORTH-12100046-03",
     "title": "תחקיר צה\"ל על סיכול חוליית מחבלים בדרום סוריה",
     "summary": "הרמטכ\"ל קיים תחקיר בנוגע לפעילות שבה סוכלו שישה מחבלים בדרום סוריה, והצהיר כי כוחות הביטחון הישראליים ממשיכים לפעול בחזית הסורית באופן רציף כדי להבטיח את הביטחון.",
     "axis": "ישראל - סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T17:36:05+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T17:36:05+00:00",
     "last_update_at": "2026-12-09T17:36:05+00:00",
     "what_is_not_verified": "זהות המחבלים והשתייכותם הארגונית המדויקת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_idf",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/idf_telegram/25800",
       "published_at": "2026-12-09T17:36:05+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12100046-04",
     "title": "סיכול הברחת טילי נ\"ט וחימוש מסוריה ללבנון",
     "summary": "צבא לבנון איתר ותפס אמצעי לחימה שהוברחו מסוריה למבנה באזור ואדי ח'אלד בצפון לבנון, שכללו שני טילי נ\"ט מסוג פגוט ושבעה פגזי רסס שנועדו לפי החשד להתעצמות חזבאללה.",
     "axis": "סוריה - לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-04T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T07:40:31+00:00",
     "last_update_at": "2026-12-09T07:40:31+00:00",
     "what_is_not_verified": "הנתיב המדויק שבו עבר המשלוח (מעבר רשמי או בלתי רשמי)",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_alma",
       "source_root_id": "or_unknown_origin",
       "url": "https://israel-alma.org/anti-tank-guided-missiles-smuggled-from-syria-into-lebanon-hezbollahs-military-buildup-efforts-continue/",
       "published_at": "2026-12-09T07:40:31+00:00"
      }
     ],
     "places": [
      {
       "name": "ואדי ח'אלד, לבנון",
       "lat": 34.6233,
       "lon": 36.3876
      }
     ]
    },
    {
     "id": "NORTH-12100046-05",
     "title": "מתיחות והפגנות בלבנון בעקבות חקירת משלוח אמל\"ח",
     "summary": "הפגנות וחסימות צירים התרחשו בביירות ובאזורים שונים בלבנון לאחר שנשיא המדינה חתם על צו להעברת חקירת הברחת אמל\"ח בדהר אל-בידר למועצה המשפטית, צעד שגרר אזהרות מצד יו\"ר הפרלמנט ברי ושגריר איראן, ואי-ודאות לגבי השתתפות שרי חזבאללה ואמל בישיבת הממשלה.",
     "axis": "לבנון פנים / חזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-09T11:13:34+00:00",
     "last_update_at": "2026-12-09T14:52:00+00:00",
     "what_is_not_verified": "האם שרי חזבאללה ואמל יחרימו בפועל את ישיבת הממשלה ומה הקשר הישיר ללחץ הכלכלי על איראן",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/news-bulletin-reports/971840/lebanons-street-protests-a-domestic-crisis-with-regional-dimensions/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-971840",
       "published_at": "2026-12-09T14:52:00+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/971836/amal-and-hezbollah-ministers-yet-to-decide-on-attending-thursdays-cabi/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-971836",
       "published_at": "2026-12-09T13:07:06+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/160907/",
       "published_at": "2026-12-09T12:36:52+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/971824/aoun-questions-protesters-actions-will-roadblocks-bring-the-souths-lib/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-971824",
       "published_at": "2026-12-09T11:13:34+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      },
      {
       "name": "דהר אל-בידר, לבנון",
       "lat": 33.8109,
       "lon": 35.7661
      }
     ]
    },
    {
     "id": "NORTH-12100046-06",
     "title": "היערכות מדינית ובינלאומית לקראת סיום מנדט יוניפ\"ל",
     "summary": "נשיא לבנון קיים דיונים עם נציג האו\"ם בנוגע להסדרים שייקבעו עם תום מנדט כוח יוניפ\"ל בדרום המדינה, בעוד הפרלמנט באירלנד אישר חקיקה המאפשרת שיגור חיילים למשימות שמירת שלום גם ללא החלטת מועצת הביטחון.",
     "axis": "לבנון - או\"ם",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-09T09:35:15+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-09T09:35:15+00:00",
     "last_update_at": "2026-12-09T23:47:01+00:00",
     "what_is_not_verified": "מתווה ההסדרים העתידי שייקבע במועצת הביטחון של האו\"ם",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/europe/article/22033984",
       "published_at": "2026-12-09T23:47:01+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/971804/president-aoun-discusses-post-unifil-arrangements-with-un-official/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-971804",
       "published_at": "2026-12-09T09:35:15+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      }
     ]
    },
    {
     "id": "NORTH-12100046-07",
     "title": "בחינת העברת הטיפול בסיוע לדרוזים בסוריה למשרד ראש הממשלה בישראל",
     "summary": "מערכת הביטחון הישראלית דנה בהעברת ניהול המעורבות והסיוע לעדה הדרוזית בסוריה מאחריות צה\"ל לאחריות גורמים במשרד ראש הממשלה, לצורך הרחבת המענה להיבטים מדיניים ודיפלומטיים לצד הסיוע ההומניטרי.",
     "axis": "ישראל - סוריה",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T20:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-09T09:55:01+00:00",
     "last_update_at": "2026-12-09T09:55:01+00:00",
     "what_is_not_verified": "קבלת החלטה רשמית סופית ומועד יישומה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/israel-weighs-shift-from-army-to-pm-on-syrias-druze/",
       "published_at": "2026-12-09T09:55:01+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12100046-08",
     "title": "חשיפת סמל וזהות חזותית חדשה לצבא סוריה",
     "summary": "משרד ההגנה הסורי הציג בדמשק סמל וערכים חדשים לצבא לרגל יום השחרור ושנתיים להפלת משטר אסד, באירוע שלווה בברכות בינלאומיות ובהארת מבנים סמליים במדינות האזור ובטורקיה.",
     "axis": "סוריה פנים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T14:12:52+00:00",
     "last_update_at": "2026-12-09T17:54:43+00:00",
     "what_is_not_verified": "מידת השינוי המבני והתפקודי הממשי בצבא סוריה בעקבות מיתוג זה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/americas/trump-praises-syrians-resilience-and-perseverance-in-letter-to-president-sharaa/4153532",
       "published_at": "2026-12-09T17:54:43+00:00"
      },
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/landmarks-light-up-for-syrias-national-day/",
       "published_at": "2026-12-09T16:20:25+00:00"
      },
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/pledge-strength-steadfastness-as-syrian-army-unveils-new-identity/",
       "published_at": "2026-12-09T14:12:52+00:00"
      }
     ],
     "places": [
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      },
      {
       "name": "איסטנבול, טורקיה",
       "lat": 41.0064,
       "lon": 28.9759
      }
     ]
    },
    {
     "id": "NORTH-12100046-09",
     "title": "הקלת פיקוח היצוא האמריקני על סוריה",
     "summary": "מחלקת המסחר של ארה\"ב שינתה את סיווגה של סוריה והעבירה אותה מקבוצות המדינות התומכות בטרור לקבוצה המאפשרת הרחבת פטורים מרישיונות יצוא ומסחר בטובין ובטכנולוגיות.",
     "axis": "סוריה - ארצות הברית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-08T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-09T00:26:50+00:00",
     "last_update_at": "2026-12-09T00:46:11+00:00",
     "what_is_not_verified": "היקף המוצרים המדויק שיאושר ליצוא בפועל",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/us-eases-export-controls-on-syria/",
       "published_at": "2026-12-09T00:26:50+00:00"
      }
     ],
     "places": [
      {
       "name": "וושינגטון, ארצות הברית",
       "lat": 38.8951,
       "lon": -77.0364
      }
     ]
    }
   ],
   "not_verified": [
    "האם התרחשה חדירה בפועל בגבול סוריה במהלך האירוע הביטחוני בקוניטרה",
    "מהות שיתוף הפעולה החשאי בין ישראל לסוריה שעליו הכריז שר החוץ האמריקני",
    "מידת ההשפעה הישירה של הלחץ הכלכלי על איראן כגורם המניע את המחאות בביירות",
    "טענות על אספקת נשק ישראלי להגנה עצמית של הדרוזים בסוריה המיוחסות לתקשורת זרה"
   ],
   "map": {
    "confidence": "medium",
    "is_assessment": true,
    "note": "הערכה אנליטית מבוססת דיווחים — לא קו שליטה מאומת בשטח.",
    "layers": []
   },
   "economy": [
    {
     "indicator": "דולר/שקל",
     "value": 3.2767,
     "unit": "ILS",
     "change_pct": 0.23,
     "source_id": "src_ecb",
     "as_of": "2026-12-09T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "מניעת יכולת גרעינית מאיראן והבטחת עליונות צבאית מול איומי שלוחותיה לרבות חזבאללה",
      "שמירה על ביטחון יישובי הצפון ושיקומם"
     ],
     "inferred": [
      "מניעת התבססות תשתיות טרור בדרום סוריה ויצירת חיץ ביטחוני",
      "העברת ניהול הקשרים עם הדרוזים בסוריה לערוץ מדיני תחת ראש הממשלה"
     ],
     "forecast": [
      "המשך פעולות מנע וסיכול נקודתיות בדרום סוריה לצד תגבור מערכי התצפית והאש בגבול"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "חתירה לקידום הסכמי שלום בין ישראל לסוריה ובין ישראל ללבנון כמורשת ממשל",
      "הקלת מגבלות יצוא ומסחר על המשטר החדש בסוריה"
     ],
     "inferred": [
      "שילוב סוריה במערך אזורי מתון ודחיקת ההשפעה האיראנית מהמדינה"
     ],
     "forecast": [
      "הגברת הלחץ הדיפלומטי על הממשלה החדשה בישראל לפתוח בערוצי הידברות עם דמשק"
     ]
    },
    {
     "actor": "חזבאללה",
     "declared": [
      "סירוב להתפרק מנשקו והמשך עמידה מול תוכניות מערביות לפירוקו"
     ],
     "inferred": [
      "שיקום היכולות הצבאיות באמצעות הברחות אמצעי לחימה ונשק מסוריה",
      "הפעלת לחץ פוליטי ואזרחי בלבנון למניעת חקירה ופגיעה בנתיבי האספקה שלו"
     ],
     "forecast": [
      "החרפת המאבק הפוליטי הפנימי בלבנון מול מוסדות המדינה במקרה של המשך החרמת משלוחי נשק"
     ]
    },
    {
     "actor": "השלטון החדש בסוריה",
     "declared": [
      "בניית זהות לאומית וצבאית חדשה המבוססת על ריבונות ולכידות, וציון שנתיים לשחרור"
     ],
     "inferred": [
      "השגת לגיטימציה בינלאומית והסרת סנקציות כלכליות מערביות",
      "ניהול מגעים חשאיים עם ישראל לצורך הבטחת יציבות ומניעת הסלמה"
     ],
     "forecast": [
      "המשך פתיחות כלכלית הדרגתית כלפי המערב ומדינות האזור תוך ניסיון לייצב את השליטה בגבולות"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_alma",
     "url": "https://israel-alma.org/anti-tank-guided-missiles-smuggled-from-syria-into-lebanon-hezbollahs-military-buildup-efforts-continue/",
     "accessed_at": "2026-12-10T00:46:11+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/160907/",
     "accessed_at": "2026-12-10T00:46:11+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/rubio-cites-cooperation-between-syria-and-israel",
     "accessed_at": "2026-12-10T00:46:11+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/americas/trump-praises-syrians-resilience-and-perseverance-in-letter-to-president-sharaa/4153532",
     "accessed_at": "2026-12-10T00:46:11+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/us-eases-export-controls-on-syria/",
     "accessed_at": "2026-12-10T00:46:11+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/europe/article/22033984",
     "accessed_at": "2026-12-10T00:46:11+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/lebanon-news/971804/president-aoun-discusses-post-unifil-arrangements-with-un-official/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-971804",
     "accessed_at": "2026-12-10T00:46:11+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1397127",
     "accessed_at": "2026-12-10T00:46:11+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135057",
     "accessed_at": "2026-12-10T00:46:11+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50317",
     "accessed_at": "2026-12-10T00:46:11+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25800",
     "accessed_at": "2026-12-10T00:46:11+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95295",
     "accessed_at": "2026-12-10T00:46:11+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383965380",
     "accessed_at": "2026-12-10T00:46:11+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/hjgvlrdlqg",
     "accessed_at": "2026-12-10T00:46:11+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-09T03:43:40+00:00",
  "changes": {
   "NORTH-12100046-01": {
    "kind": "possible",
    "prev": "אזרחים ישראלים חצו את הגבול לסוריה והוחזרו",
    "score": 0.467
   },
   "NORTH-12100046-02": {
    "kind": "new"
   },
   "NORTH-12100046-03": {
    "kind": "new"
   },
   "NORTH-12100046-04": {
    "kind": "new"
   },
   "NORTH-12100046-05": {
    "kind": "possible",
    "prev": "עימותים והפגנות בביירות סביב פרשת חומרי הנפץ",
    "score": 0.633
   },
   "NORTH-12100046-06": {
    "kind": "new"
   },
   "NORTH-12100046-07": {
    "kind": "new"
   },
   "NORTH-12100046-08": {
    "kind": "new"
   },
   "NORTH-12100046-09": {
    "kind": "new"
   }
  }
 }
};
