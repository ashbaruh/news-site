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
  "draft": "drafts/ukraine/2026-12-10T1714__ukraine-202612101714.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-10T17:14:36+00:00",
   "window": {
    "from": "2026-12-09T17:14:36+00:00",
    "to": "2026-12-10T17:14:36+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "ukraine-202612101714"
   },
   "summary": "המלחמה בין רוסיה לאוקראינה נמשכת תוך חילופי תקיפות אוויריות נרחבות עמוק בשטח שתי המדינות, בדגש על פגיעה בתשתיות צבאיות ותעשייתיות ובריכוזי אוכלוסייה. במקביל, מתנהל מאבק מדיני ודיפלומטי סביב סיוע כלכלי אירופאי ואמריקאי לאוקראינה וחילופי הצהרות לגבי מצב החזית.",
   "fronts": [
    {
     "name": "חזית המזרח (דונצק)",
     "status": "פעיל עם התקדמות רוסית מוצהרת"
    },
    {
     "name": "חזית הדרום (זפוריז'יה, חרסון)",
     "status": "פעיל עם תקיפות הדדיות"
    },
    {
     "name": "חזית העורק האווירי ותשתיות האנרגיה",
     "status": "פעיל מאוד"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12101714-01",
     "title": "מתקפה אוקראינית על טגאנרוג",
     "summary": "כוחות אוקראיניים תקפו את העיר טגאנרוג ברוסיה, וגרמו לנפגעים ולנזק למבנים.",
     "axis": "תקיפות והגנה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-10T15:15:58+00:00",
     "last_update_at": "2026-12-10T17:08:09+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק והיעד המדויק של התקיפה אינם מאומתים באופן מלא מעבר להצהרות רשמיות וניתוחי עזר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "fh_63289ef05f9bd34f",
       "url": "https://meduza.io/en/news/2026/12/10/death-toll-from-ukrainian-strike-on-the-southern-russian-city-of-taganrog-rises-to-14-with-nine-people-still-missing-rostov-governor-yuri-slyusar-says",
       "published_at": "2026-12-10T17:08:09+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "fh_63289ef05f9bd34f",
       "url": "https://tass.com/politics/2233205",
       "published_at": "2026-12-10T16:59:51+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "fh_63289ef05f9bd34f",
       "url": "https://meduza.io/en/feature/2026/12/10/ukraine-launches-its-largest-attack-on-russia-s-taganrog-since-the-start-of-the-full-scale-war-likely-targeting-a-drone-factory-russia-strikes-ukrainian-cities-hitting-a-shopping-mall-in-chernihiv",
       "published_at": "2026-12-10T15:52:51+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "fh_63289ef05f9bd34f",
       "url": "https://meduza.io/en/news/2026/12/10/ukrainian-missile-strike-hits-russian-semiconductor-plant-supplying-defense-industry",
       "published_at": "2026-12-10T15:15:58+00:00"
      }
     ],
     "places": [
      {
       "name": "טגאנרוג, רוסיה",
       "lat": 47.2155,
       "lon": 38.9284
      }
     ]
    },
    {
     "id": "UKRAINE-12101714-02",
     "title": "תקיפות רוסיות על ערים באוקראינה",
     "summary": "רוסיה ביצעה תקיפות על מספר ערים באוקראינה ביניהן צ'רניגוב וזפוריז'יה, שגרמו לנפגעים ולנזק לתשתיות אזרחיות.",
     "axis": "תקיפות והגנה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-10T12:14:56+00:00",
     "last_update_at": "2026-12-10T16:34:00+00:00",
     "what_is_not_verified": "היקף הנזק המלא בכלל המוקדים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_d70dcf3ea4000dd4",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/10/8067152/",
       "published_at": "2026-12-10T16:34:00+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "fh_d70dcf3ea4000dd4",
       "url": "https://meduza.io/en/feature/2026/12/10/ukraine-launches-its-largest-attack-on-russia-s-taganrog-since-the-start-of-the-full-scale-war-likely-targeting-a-drone-factory-russia-strikes-ukrainian-cities-hitting-a-shopping-mall-in-chernihiv",
       "published_at": "2026-12-10T15:52:51+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_d527a7fd79330cbe",
       "url": "https://www.theguardian.com/world/video/2026/dec/10/cctv-captures-moment-of-russian-strike-on-ukrainian-shopping-centre-video",
       "published_at": "2026-12-10T12:14:56+00:00"
      }
     ],
     "places": [
      {
       "name": "זפוריז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      },
      {
       "name": "צ'רניגוב, אוקראינה",
       "lat": 51.4941,
       "lon": 31.2943
      }
     ]
    },
    {
     "id": "UKRAINE-12101714-03",
     "title": "תקיפת מפעל ברוסיה במחוז אוריול",
     "summary": "אוקראינה תקפה מתקן תעשייתי במחוז אוריול המייצר רכיבים לתעשייה הצבאית הרוסית.",
     "axis": "תקיפות והגנה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-10T15:15:58+00:00",
     "last_update_at": "2026-12-10T15:46:00+00:00",
     "what_is_not_verified": "הנזק המדויק שנגרם למפעל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/10/8067145/",
       "published_at": "2026-12-10T15:46:00+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/10/ukrainian-missile-strike-hits-russian-semiconductor-plant-supplying-defense-industry",
       "published_at": "2026-12-10T15:15:58+00:00"
      }
     ],
     "places": [
      {
       "name": "בולחוב, רוסיה",
       "lat": 53.449,
       "lon": 36.0022
      }
     ]
    },
    {
     "id": "UKRAINE-12101714-04",
     "title": "הצהרת פוטין על הנוכחות הצבאית בקלינינגרד",
     "summary": "נשיא רוסיה ולדימיר פוטין הודיע על תוכניות לחזק את הנוכחות הצבאית במובלעת קלינינגרד.",
     "axis": "משא ומתן מדיני",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-10T15:37:31+00:00",
     "last_update_at": "2026-12-10T16:21:43+00:00",
     "what_is_not_verified": "האם אכן ימומשו כלל היעדים במסמכים שצוטטו על ידי המודיעין האוקראיני.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "fh_4ff06cda17a93c8e",
       "url": "https://meduza.io/en/news/2026/12/10/russia-is-building-up-military-forces-in-kaliningrad-zelensky-says",
       "published_at": "2026-12-10T16:21:43+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_4ff06cda17a93c8e",
       "url": "https://www.ukrinform.net/rubric-polytics/4193889-zelensky-says-russia-planning-to-deploy-over-40000-troops-in-kaliningrad-region.html",
       "published_at": "2026-12-10T16:18:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_4ff06cda17a93c8e",
       "url": "https://www.theguardian.com/world/2026/dec/10/vladimir-putin-ukraine-war-veiled-nuclear-threat-annual-press-conference",
       "published_at": "2026-12-10T15:37:31+00:00"
      }
     ],
     "places": [
      {
       "name": "קלינינגרד, רוסיה",
       "lat": 54.7046,
       "lon": 20.4566
      }
     ]
    }
   ],
   "not_verified": [
    "מספר הנפגעים והנזקים המדויקים בכל זירות התקיפה שנויות במחלוקת או ללא אישור רשמי מלא",
    "תוכניות צבאיות מדויקות של רוסיה בקלינינגרד מעבר לדיווחים מודיעיניים",
    "היקף הסיוע הפיננסי העתידי המדויק של האיחוד האירופי לאוקראינה לשנים הבאות"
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
     "value": 1.0855,
     "unit": "USD",
     "change_pct": -0.23,
     "source_id": "src_ecb",
     "as_of": "2026-12-10T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "הגנה על ריבונות המדינה והמשך הלחימה נגד הפלישה הרוסית",
      "גיוס מימון בינלאומי נרחב לצורך שיקום צבאי וכלכלי"
     ],
     "inferred": [
      "פגיעה במתקנים תעשייתיים וצבאיים בתוך רוסיה כדי לשבש את יכולות הייצור שלה",
      "שמירת תמיכת בעלות בריתה המערביות מול שחיקה אפשרית"
     ],
     "forecast": [
      "המשך מאמצים להשגת חבילות סיוע חוץ נוספות למרות קשיים פוליטיים במערב",
      "הגברת התקיפות באמצעות כטב\"מים וטילים לעבר עומק השטח הרוסי"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "המשך המבצע הצבאי עד להשגת יעדיה",
      "חיזוק הנוכחות הצבאית באזורים אסטרטגיים כמו קלינינגרד"
     ],
     "inferred": [
      "המשך לחץ צבאי לאורך החזית ושחיקת התשתיות האזרחיות והאנרגטיות של אוקראינה",
      "ניסיון לערער את היציבות הכלכלית והפוליטית של אוקראינה ותמיכת המערב בה"
     ],
     "forecast": [
      "המשך התקיפות על מתקנים תעשייתיים ואנרגטיים באוקראינה במהלך החורף",
      "ביסוס אחיזה בשטחים שנכבשו תוך דחיית יוזמות שלום שאינן תואמות את תנאיה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/10/vladimir-putin-ukraine-war-veiled-nuclear-threat-annual-press-conference",
     "accessed_at": "2026-12-10T17:14:36+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/10/russia-is-building-up-military-forces-in-kaliningrad-zelensky-says",
     "accessed_at": "2026-12-10T17:14:36+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/10/8067145/",
     "accessed_at": "2026-12-10T17:14:36+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/politics/2233205",
     "accessed_at": "2026-12-10T17:14:36+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-polytics/4193889-zelensky-says-russia-planning-to-deploy-over-40000-troops-in-kaliningrad-region.html",
     "accessed_at": "2026-12-10T17:14:36+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-10T00:42:21+00:00",
  "changes": {
   "UKRAINE-12101714-01": {
    "kind": "new"
   },
   "UKRAINE-12101714-02": {
    "kind": "new"
   },
   "UKRAINE-12101714-03": {
    "kind": "possible",
    "prev": "פגיעת טילים אוקראיניים במפעל בטגנרוג שברוסיה",
    "score": 0.467
   },
   "UKRAINE-12101714-04": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-10T1723__north-202612101723.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-10T17:23:54+00:00",
   "window": {
    "from": "2026-12-09T17:23:54+00:00",
    "to": "2026-12-10T17:23:54+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "north-202612101723"
   },
   "summary": "הזירה הצפונית מתאפיינת במתיחות מוגברת, הכוללת עימותים פוליטיים וביטחוניים פנימיים בלבנון סביב ניסיונות פירוק חיזבאללה והפגנות תומכיו, לצד פעילות צבאית מתמשכת של ישראל בדרום לבנון ובדרום סוריה הכוללת יירוטים ותקיפות. במקביל, ממשלת ישראל החדשה מקדמת מדיניות של שמירה על עליונות צבאית והתבססות בהתנחלויות.",
   "fronts": [
    {
     "name": "החזית הלבנונית",
     "status": "פעילה ומתוחה עקב מחאות חיזבאללה, חסימות כבישים, ותקיפות צבאיות הדדיות."
    },
    {
     "name": "החזית הסורית",
     "status": "פעילה עם אירועי יירוט תקיפות ותנועות חשודות בגבול הדרומי."
    }
   ],
   "events": [
    {
     "id": "NORTH-12101723-01",
     "title": "שיגור מיירט לעבר מטרה אווירית בדרום סוריה",
     "summary": "צה\"ל דיווח כי שגר מיירט לעבר מטרה אווירית חשודה במרחב דרום סוריה, ללא הפעלת התרעות על פי מדיניות.",
     "axis": "הזירה הצפונית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T14:44:50+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-10T14:44:50+00:00",
     "last_update_at": "2026-12-10T14:50:01+00:00",
     "what_is_not_verified": "זהות המטרה החשודה לא פורטה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_d3d71d23c0dafaf9",
       "url": "https://t.me/abualiexpress/135098",
       "published_at": "2026-12-10T14:50:01+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "fh_d3d71d23c0dafaf9",
       "url": "https://www.maariv.co.il/breaking-news/article-1397381",
       "published_at": "2026-12-10T14:44:50+00:00"
      },
      {
       "source_id": "src_tg_idf",
       "source_root_id": "fh_d3d71d23c0dafaf9",
       "url": "https://t.me/idf_telegram/25805",
       "published_at": "2026-12-10T14:44:50+00:00"
      }
     ],
     "places": [
      {
       "name": "דרום סוריה",
       "lat": 35.9664,
       "lon": 40.8012
      }
     ]
    },
    {
     "id": "NORTH-12101723-02",
     "title": "תמיכת האיחוד האירופי בצבא לבנון וגינוי פעולות חיזבאללה",
     "summary": "האיחוד האירופי גינה את מעשי האלימות מצד תומכי חיזבאללה נגד אנשי צבא לבנון וכוחות הביטחון, והביע תמיכה במאמצי הרשויות בלבנון לשמור על שלום אזרחי.",
     "axis": "הזירה הצפונית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T10:04:32+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-10T10:04:32+00:00",
     "last_update_at": "2026-12-10T10:04:32+00:00",
     "what_is_not_verified": "פרטים נוספים לא מאומתים לגבי היקף הנפגעים המלא.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_lbci",
       "source_root_id": "fh_bcec91486bf39d4a",
       "url": "https://www.lbcgroup.tv/news/lebanon-news/971932/eu-praises-lebanese-armys-dedication-to-protecting-security/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-971932",
       "published_at": "2026-12-10T10:04:32+00:00"
      }
     ],
     "places": [
      {
       "name": "לבנון",
       "lat": 40.3757,
       "lon": -76.4626
      }
     ]
    },
    {
     "id": "NORTH-12101723-03",
     "title": "תקיפות והפצצות של ישראל באזור זואר אל-שרקיא בדרום לבנון",
     "summary": "דווח על הפצצות של ישראל באזור זואר אל-שרקיא המשקיף על נהר הליטני בדרום לבנון, לצד פיצוצים עזים.",
     "axis": "הזירה הצפונית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T14:10:51+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-10T14:10:51+00:00",
     "last_update_at": "2026-12-10T14:10:51+00:00",
     "what_is_not_verified": "פרטים מדויקים על נזקים או יעדים ספציפיים לא מאומתים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/israel-bombing-zawar-al-sharqiyah-southern-lebanon",
       "published_at": "2026-12-10T14:10:51+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12101723-04",
     "title": "דחיית ישיבת ממשלת לבנון בעקבות חסימות כבישים על ידי תומכי חיזבאללה",
     "summary": "ראש ממשלת לבנון דחה ישיבת ממשלה מתוכננת לאחר שתומכי חיזבאללה חסמו כבישים בביירות במחאה על העמדת חברי ארגון לדין בגין חשד להברחת חומרי נפץ.",
     "axis": "הזירה הצפונית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T14:05:33+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-10T14:05:33+00:00",
     "last_update_at": "2026-12-10T15:29:49+00:00",
     "what_is_not_verified": "ההשלכות המלאות של דחיית הישיבה על תוכניות החשמל של קטאר אינן מאומתות במלואן.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "fh_bf5985806770c1ef",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22040667",
       "published_at": "2026-12-10T15:29:49+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_bf5985806770c1ef",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/lebanese-cabinet-meeting-postponed-after-hezbollah-supporters-block",
       "published_at": "2026-12-10T14:05:33+00:00"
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
     "id": "NORTH-12101723-05",
     "title": "חידוש שיחות צבאיות בחסות אמריקאית בין לבנון לישראל",
     "summary": "מקורות דיווחו כי לבנון וישראל חידשו שיחות צבאיות באמצעות קישור וידאו משגרירויות ארצות הברית, כאשר לבנון צפויה להעלות סוגיות של הפרות והיערכות בגבול הדרום.",
     "axis": "הזירה הצפונית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-10T15:29:51+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-10T15:29:51+00:00",
     "last_update_at": "2026-12-10T15:29:51+00:00",
     "what_is_not_verified": "פרטי ההסכמות או הדרישות המדויקות שעלו בשיחות אינם מאומתים ממקור רשמי ישיר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/lebanon-israel-resume-us-sponsored-military-talks-official/4154807",
       "published_at": "2026-12-10T15:29:51+00:00"
      }
     ],
     "places": [
      {
       "name": "לבנון וישראל",
       "lat": 31.9007,
       "lon": 35.2088
      }
     ]
    }
   ],
   "not_verified": [
    "טענות על אפשרות שפיצוצים של צה\"ל בדרום לבנון יעוררו רעידת אדמה משמעותית",
    "דיווחים על כך שארצות הברית מתאמת ישירות עם ישראל צעדים מול המשבר הפוליטי בלבנון"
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
     "value": 3.2828,
     "unit": "ILS",
     "change_pct": 0.19,
     "source_id": "src_ecb",
     "as_of": "2026-12-10T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "השמדת חמאס",
      "הרחבת התנחלויות וחיזוק האחיזה ביהודה ושומרון",
      "בלימת איראן ושלוחותיה"
     ],
     "inferred": [
      "שימור חופש פעולה צבאי בכלל הגזרות",
      "סיכול איומים בגבול סוריה ולבנון"
     ],
     "forecast": [
      "המשך פעילות צבאית עצימה בגבול הצפון",
      "שימור דריכות גבוהה מול התפתחויות בסוריה ובלבנון"
     ]
    },
    {
     "actor": "חיזבאללה",
     "declared": [
      "התנגדות למהלכי פירוק הנשק של הממשלה הלבנונית",
      "מחאה נגד העמדת חברי הארגון לדין"
     ],
     "inferred": [
      "שימור כוחו הצבאי והפוליטי חרף לחצים פנימיים וחיצוניים",
      "שימוש בהפגנות לחץ על הממסד בביירות"
     ],
     "forecast": [
      "המשך שיבוש הפעילות הציבורית בלבנון במקרה של החמרת הצעדים נגדו"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/lebanon-israel-resume-us-sponsored-military-talks-official/4154807",
     "accessed_at": "2026-12-10T17:23:54+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22040667",
     "accessed_at": "2026-12-10T17:23:54+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/lebanon-news/971932/eu-praises-lebanese-armys-dedication-to-protecting-security/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-971932",
     "accessed_at": "2026-12-10T17:23:54+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1397381",
     "accessed_at": "2026-12-10T17:23:54+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/lebanese-cabinet-meeting-postponed-after-hezbollah-supporters-block",
     "accessed_at": "2026-12-10T17:23:54+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135098",
     "accessed_at": "2026-12-10T17:23:54+00:00"
    },
    {
     "source_id": "src_tg_idf",
     "url": "https://t.me/idf_telegram/25805",
     "accessed_at": "2026-12-10T17:23:54+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-10T00:46:11+00:00",
  "changes": {
   "NORTH-12101723-01": {
    "kind": "possible",
    "prev": "תחקיר צה\"ל על סיכול חוליית מחבלים בדרום סוריה",
    "score": 0.467
   },
   "NORTH-12101723-02": {
    "kind": "new"
   },
   "NORTH-12101723-03": {
    "kind": "new"
   },
   "NORTH-12101723-04": {
    "kind": "possible",
    "prev": "מתיחות והפגנות בלבנון בעקבות חקירת משלוח אמל\"ח",
    "score": 0.633
   },
   "NORTH-12101723-05": {
    "kind": "new"
   }
  }
 }
};
