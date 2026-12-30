/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-30T0043__yemen-202612300043.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-30T00:43:16+00:00",
   "window": {
    "from": "2026-12-29T00:43:16+00:00",
    "to": "2026-12-30T00:43:16+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202612300043"
   },
   "summary": "הלחימה בין החות'ים לקואליציה בראשות סעודיה ולממשלת תימן מסלימה בחדות בשורה של חזיתות יבשתיות וימיות. עימותים עזים מתחוללים סביב העיר תעז והמצור עליה, תוך חילופי מהלומות כבדים שגבו את חייו של מפקד צבאי בכיר בממשלת תימן. במקביל, העימות הישיר מול סעודיה מתרחב בעקבות תקיפות אוויריות קטלניות במוח'ה ובמתקני נשק, שהובילו לאיומי חות'ים על נמלי הים האדום ולטענות בדבר תקיפת תשתיות אנרגיה ושדות תעופה סעודיים.",
   "fronts": [
    {
     "name": "חזית תעז ודרום תימן",
     "status": "קרבות עזים בניסיון הממשלה להבקיע את המצור, נפילת מפקד צבאי בכיר וטענות להישגים טריטוריאליים הדדיים"
    },
    {
     "name": "חזית הים האדום וחוף תימן",
     "status": "תקיפות אוויריות כבדות של הקואליציה במוח'ה ובראס עיסא, לצד איומי חות'ים על כלל נמלי הים האדום של סעודיה"
    },
    {
     "name": "חזית העימות החות'י-סעודי",
     "status": "חילופי מהלומות ישירים, טענות חות'יות לפגיעה במתקני אנרגיה בסעודיה והתרעות ביטחוניות חמורות"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12300043-01",
     "title": "תקיפות אוויריות בעיר הנמל מוח'ה ודיווח על עשרות הרוגים",
     "summary": "תקיפה אווירית המיוחסת לקואליציה בראשות סעודיה פגעה בעיר הנמל מוח'ה שלחוף הים האדום. לפי משרד הבריאות הפועל תחת החות'ים, מניין ההרוגים הגיע ל-37 בני אדם ולפחות 12 נפצעו, בעוד גורם ממשלתי תימני טען כי היעד היה התכנסויות חמושים חות'ים באזור שהוכרז כשטח צבאי סגור.",
     "axis": "הים האדום ומצר באב אל-מנדב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T11:46:28+00:00",
     "last_update_at": "2026-12-29T22:51:38+00:00",
     "what_is_not_verified": "מספר ההרוגים המדויק וזהותם (אזרחים מול חמושים חות'ים) שנויים במחלוקת בין הצדדים ולא אומתו ממקור עצמאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-call-evacuation-all-saudi-red-sea-ports",
       "published_at": "2026-12-29T22:51:38+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/death-toll",
       "published_at": "2026-12-29T20:13:22+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-say-saudi-airstrike-kills-28-mocha",
       "published_at": "2026-12-29T11:46:28+00:00"
      }
     ],
     "places": [
      {
       "name": "מוח'ה, תימן",
       "lat": 13.3179,
       "lon": 43.2501
      }
     ]
    },
    {
     "id": "YEMEN-12300043-02",
     "title": "הוראת החות'ים לפינוי מיידי של נמלי ים סעודיים בים האדום",
     "summary": "מרכז התיאום לפעולות הומניטריות של החות'ים הוציא הנחיה הדורשת לפנות באופן מיידי שבעה נמלים סעודיים לאורך הים האדום, בהם ג'דה, ינבוע, ג'יזאן ונאום, בעקבות התקיפות בעיר מוח'ה.",
     "axis": "העימות בין החות'ים לסעודיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T15:46:05+00:00",
     "last_update_at": "2026-12-29T22:51:38+00:00",
     "what_is_not_verified": "מידת היישום וההשפעה המעשית של האזהרה על פעילות הנמלים הסעודיים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-call-evacuation-all-saudi-red-sea-ports",
       "published_at": "2026-12-29T22:51:38+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/un-urges-no-further-cuba-strikes-houthis-say-launched-strikes",
       "published_at": "2026-12-29T15:46:05+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'דה, סעודיה",
       "lat": 21.5504,
       "lon": 39.1742
      },
      {
       "name": "ינבוע, סעודיה",
       "lat": 24.089,
       "lon": 38.0687
      },
      {
       "name": "ג'יזאן, סעודיה",
       "lat": 16.8947,
       "lon": 42.558
      }
     ]
    },
    {
     "id": "YEMEN-12300043-03",
     "title": "טענת החות'ים לתקיפת מתקני אנרגיה ושדה תעופה בסעודיה",
     "summary": "הדובר הצבאי של החות'ים הודיע על ביצוע ארבע תקיפות בשטח סעודיה כגמול על פגיעה במתקני נפט. התקיפות כוונו לשני מאגרי אנרגיה בנג'ראן ובג'יזאן, תחנת שאיבה של חברת ארמקו מזרחית לינבוע, ונמל התעופה הבינלאומי באבהא.",
     "axis": "העימות בין החות'ים לסעודיה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T15:46:05+00:00",
     "last_update_at": "2026-12-29T21:19:15+00:00",
     "what_is_not_verified": "הרשויות בסעודיה לא אישרו את דבר הפגיעה או הנזקים שנטענו על ידי החות'ים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-say-they-attacked-energy-facilities-across-saudi-arabia",
       "published_at": "2026-12-29T21:19:15+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/un-urges-no-further-cuba-strikes-houthis-say-launched-strikes",
       "published_at": "2026-12-29T15:46:05+00:00"
      }
     ],
     "places": [
      {
       "name": "ינבוע, סעודיה",
       "lat": 24.089,
       "lon": 38.0687
      },
      {
       "name": "אבהא, סעודיה",
       "lat": 18.2164,
       "lon": 42.5044
      },
      {
       "name": "נג'ראן, סעודיה",
       "lat": 17.544,
       "lon": 44.2247
      }
     ]
    },
    {
     "id": "YEMEN-12300043-04",
     "title": "תקיפות הקואליציה נגד סדנאות נשק ומטרות חות'יות בתימן",
     "summary": "הקואליציה בראשות סעודיה הודיעה כי השמידה סדנאות להרכבת רכיבי טילים בליסטיים וכלי טיס בלתי מאוישים, וכן מעבדות לחומרים כימיים של החות'ים. במקביל, כלי תקשורת חות'יים דיווחו על תקיפות בנמל ראס עיסא שבמחוז חודיידה, בצנעא ובאזור תעז.",
     "axis": "הלחימה הפנימית בתימן ותקיפות הקואליציה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T17:27:09+00:00",
     "last_update_at": "2026-12-29T20:10:30+00:00",
     "what_is_not_verified": "היקף ההרס של מתקני הנשק והכימיקלים לא אומת על ידי מקורות בלתי תלויים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/air-strikes-target-ras-isa-port-yemens-hodeidah",
       "published_at": "2026-12-29T20:10:30+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158578",
       "published_at": "2026-12-29T19:44:10+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemeni-government-forces-say-they-have-neutralised-863-houthi-fighters",
       "published_at": "2026-12-29T17:27:09+00:00"
      }
     ],
     "places": [
      {
       "name": "ראס עיסא, תימן",
       "lat": 15.1885,
       "lon": 42.6625
      },
      {
       "name": "צנעא, תימן",
       "lat": 15.3539,
       "lon": 44.2059
      }
     ]
    },
    {
     "id": "YEMEN-12300043-05",
     "title": "הריגת מפקד צבאי בכיר בממשלת תימן והסלמת הקרבות בתעז ולחג'",
     "summary": "ממשלת תימן אישרה את מותו של מפקד האזור הצבאי הרביעי ובריגדות הענקים הדרומיות, האלוף חמדי שוכרי א-סביחי, במהלך מבצע להסרת המצור החות'י מעל תעז. החות'ים קיבלו אחריות לפעולה מיוחדת שהביאה למותו וטענו לכיבוש הר אל-ערוס, בעוד כוחות הממשלה טענו לכיבוש שטחים באזור לחג'.",
     "axis": "חזית תעז ודרום תימן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-27T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T07:25:55+00:00",
     "last_update_at": "2026-12-29T18:46:48+00:00",
     "what_is_not_verified": "נסיבות מותו המדויקות של הגנרל ושליטת הצדדים בשטחים השונים בתעז וסביבתה נתונות בטענות סותרות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50843",
       "published_at": "2026-12-29T18:46:48+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-kill-senior-yemeni-army-officer-amid-taiz-offensive",
       "published_at": "2026-12-29T16:26:39+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/after-us-strikes-cuba-iran-says-trump-threat-global-peace",
       "published_at": "2026-12-29T07:25:55+00:00"
      }
     ],
     "places": [
      {
       "name": "תעז, תימן",
       "lat": 13.5752,
       "lon": 44.0215
      },
      {
       "name": "לחג', תימן",
       "lat": 13.0578,
       "lon": 44.8836
      }
     ]
    },
    {
     "id": "YEMEN-12300043-06",
     "title": "טענת צבא תימן על פגיעה במאות חות'ים ובלימת התקדמותם",
     "summary": "דובר כוחות הממשלה הנתמכת בידי סעודיה טען כי כוחותיו נטרלו 863 לוחמים חות'ים ביותר מ-1,200 מבצעי פגיעה בארטילריה, מהאוויר ובירי צלפים, ובלמו ניסיונות התקדמות של החות'ים בחזיתות תעז.",
     "axis": "חזית תעז ודרום תימן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T17:27:09+00:00",
     "last_update_at": "2026-12-29T17:27:09+00:00",
     "what_is_not_verified": "המספר הכולל של הנפגעים החות'ים וטווחי הזמנים המדויקים שבהם התרחשו הפגיעות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemeni-government-forces-say-they-have-neutralised-863-houthi-fighters",
       "published_at": "2026-12-29T17:27:09+00:00"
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
     "id": "YEMEN-12300043-07",
     "title": "העברת סיוע רפואי דחוף של הצלב האדום לעיר תעז הנצורה",
     "summary": "הצלב האדום מסר ציוד רפואי חיוני למתקני בריאות בתעז עקב המצור המתמשך של החות'ים על העיר, המוביל למחסור חמור במזון, מים, דלק ותרופות עבור למעלה ממיליון תושבים.",
     "axis": "המצור ההומניטרי על תעז",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T15:46:31+00:00",
     "last_update_at": "2026-12-29T16:26:39+00:00",
     "what_is_not_verified": "אין פרטים על היקף האספקה המדויק ומשך הזמן שבו תספיק לאוכלוסייה המקומית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/houthis-kill-senior-yemeni-army-officer-amid-taiz-offensive",
       "published_at": "2026-12-29T16:26:39+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/red-cross-delivers-medical-supplies-yemens-besieged-taiz",
       "published_at": "2026-12-29T15:46:31+00:00"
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
     "id": "YEMEN-12300043-08",
     "title": "אזהרת ביטחון אמריקאית בסעודיה מפני איומי תקיפה חות'יים",
     "summary": "שגרירות ארצות הברית בריאד פרסמה התרעה המפצירה באזרחים אמריקאים לנקוט עירנות מוגברת ברחבי המזרח התיכון, בשל סיכון מוגבר לתקיפות מצד החות'ים בתימן ומאמצים איראניים לפגוע בנכסים ובפקידים אמריקאים.",
     "axis": "העימות האזורי ואיומי החות'ים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T23:32:16+00:00",
     "last_update_at": "2026-12-29T23:32:16+00:00",
     "what_is_not_verified": "לא אומתו פגיעות קונקרטיות חדשות במתקנים אמריקאיים בתוך שטח סעודיה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-mission-saudi-issues-security-alert-americans-middle-east",
       "published_at": "2026-12-29T23:32:16+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "YEMEN-12300043-09",
     "title": "סיכול הברחת סמים משטחי שליטת החות'ים לסעודיה",
     "summary": "כוחות הביטחון במעבר הגבול אל-ודיעה סיכלו ארבעה ניסיונות להבריח כדורי סמים משטחים שבשליטת מיליציית החות'ים אל תחומי סעודיה.",
     "axis": "גבול תימן-סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T17:34:41+00:00",
     "last_update_at": "2026-12-29T17:34:41+00:00",
     "what_is_not_verified": "כמות הסמים המדויקת שנתפסה ומעורבות ישירה של הנהגת החות'ים בהברחה זו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158569",
       "published_at": "2026-12-29T17:34:41+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת החות'ים על פגיעה והצתת מאגרי אנרגיה בנג'ראן ובג'יזאן, תחנת שאיבה של ארמקו ונמל תעופה באבהא",
    "המספר המדויק של אבדות החות'ים בתעז (טענת הממשלה על נטרול 863 חמושים)",
    "מספר ההרוגים הסופי ואופי הנפגעים (אזרחים מול חמושים) בתקיפה בעיר מוח'ה",
    "מידת השליטה המדויקת של הצדדים ברכסי הר אל-ערוס ואזורי הגבול שבין תעז ללחג'"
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
     "value": 3.3195,
     "unit": "ILS",
     "change_pct": -0.16,
     "source_id": "src_ecb",
     "as_of": "2026-12-29T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "תנועת החות'ים (אנצאר אללה)",
     "declared": [
      "הרתעת סעודיה מפגיעה במתקנים בתימן באמצעות דרישה לפינוי נמלי הים האדום ותקיפת מתקני אנרגיה ושדות תעופה",
      "המשך הידוק המצור הצבאי והשליטה על צירי האספקה בעיר תעז"
     ],
     "inferred": [
      "הפעלת לחץ כלכלי ישיר על הממלכה הסעודית על ידי שיבוש הסחר הימי ותעשיית הנפט",
      "שימור עליונות טקטית בדרום תימן ומניעת חיבור קרקעי רציף של כוחות הממשלה בין תעז לעדן"
     ],
     "forecast": [
      "המשך ירי כטב\"מים וטילים לעבר יעדי תשתית ותחבורה בסעודיה במקרה של תקיפות נוספות בחוף תימן",
      "החרפת המשבר ההומניטרי סביב העיר תעז עקב מניעת מעבר סחורות ומזון"
     ]
    },
    {
     "actor": "הקואליציה בראשות סעודיה וממשלת תימן",
     "declared": [
      "השמדת יכולות הטילים, הכטב\"מים והמתקנים הצבאיים של החות'ים",
      "הבקעת המצור מעל העיר תעז וטיהור כיסי לחימה חות'יים"
     ],
     "inferred": [
      "מניעת איומים על חופש השיט הבינלאומי במצר באב אל-מנדב ובנמלי מערב סעודיה",
      "החלשת האחיזה הצבאית החות'ית במרכז ודרום תימן כדי לכפות עליהם עמדת נחיתות"
     ],
     "forecast": [
      "הגברת התקיפות האוויריות על מוקדי ייצור ואחסון אמל\"ח לאורך רצועת החוף של תימן",
      "המשך מבצעי הנגד הקרקעיים במחוזות תעז ולחג' למרות פגיעה בפיקוד הבכיר"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/red-cross-delivers-medical-supplies-yemens-besieged-taiz",
     "accessed_at": "2026-12-30T00:43:16+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-mission-saudi-issues-security-alert-americans-middle-east",
     "accessed_at": "2026-12-30T00:43:16+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/houthis-kill-senior-yemeni-army-officer-amid-taiz-offensive",
     "accessed_at": "2026-12-30T00:43:16+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/158569",
     "accessed_at": "2026-12-30T00:43:16+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50843",
     "accessed_at": "2026-12-30T00:43:16+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-29T10:00:34+00:00",
  "changes": {
   "YEMEN-12300043-01": {
    "kind": "new"
   },
   "YEMEN-12300043-02": {
    "kind": "new"
   },
   "YEMEN-12300043-03": {
    "kind": "possible",
    "prev": "חדירת מערכות ההגנה ותקיפת תשתיות סעודיות על ידי החות'ים",
    "score": 0.467
   },
   "YEMEN-12300043-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "גל תקיפות אוויריות וטיליות של סעודיה ברחבי תימן",
    "score": 0.817
   },
   "YEMEN-12300043-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הסלמת הלחימה במחוז תעז ומות מפקד בכיר של ממשלת תימן",
    "score": 1.0
   },
   "YEMEN-12300043-06": {
    "kind": "new"
   },
   "YEMEN-12300043-07": {
    "kind": "new"
   },
   "YEMEN-12300043-08": {
    "kind": "new"
   },
   "YEMEN-12300043-09": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-30T0040__iran-202612300040.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-30T00:40:51+00:00",
   "window": {
    "from": "2026-12-29T00:40:51+00:00",
    "to": "2026-12-30T00:40:51+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612300040"
   },
   "summary": "העימות בין איראן לבין ארצות הברית וישראל מתאפיין בלוחמה רב-זירתית מתמשכת הכוללת פגיעה בנתיבי שיט במצר הורמוז, איומים על נכסים אמריקניים במפרץ וניסיונות של טהרן לחמש מיליציות בעיראק. ארצות הברית מפעילה לחץ צבאי וכלכלי כבד לצד שקילת תגובות לתקיפות ימיות, בעוד בישראל ובארה\"ב מזהים ניסיונות איראניים להרחבת מעגלי האיום. במקביל, המערכה מתנהלת תחת לחץ פנימי ובינלאומי לקראת חילופי שלטון בקונגרס האמריקני ומשבר כלכלי הולך ומעמיק בתוך איראן.",
   "fronts": [
    {
     "name": "מצר הורמוז והמפרץ",
     "status": "פגיעות במכליות נפט, איומים על נכסים אמריקניים והרחבת נוכחות בינלאומית"
    },
    {
     "name": "עיראק",
     "status": "הזרמת נשק ומימון איראני למיליציות חמושות מול ניסיונות פירוק של הממשלה המקומית"
    },
    {
     "name": "הזירה המדינית-גרעינית מול ארה\"ב",
     "status": "מלחמה נמשכת, שיתוק במשא ומתן להסכם וסנקציות כלכליות כבדות"
    },
    {
     "name": "ישראל - חזבאללה - איראן",
     "status": "סיכולים ממוקדים של מפקדים בכירים ותמיכה איראנית בתגובה צבאית"
    }
   ],
   "events": [
    {
     "id": "IRAN-12300040-01",
     "title": "התרעת אבטחה אמריקנית במזרח התיכון בעקבות תקיפות ואיומים איראניים",
     "summary": "נציגות ארצות הברית בסעודיה פרסמה אזהרה לאזרחיה באזור מפני כוונות פגיעה איראניות בבכירים ובמתקנים, וציינה מתקפות שכבר פגעו בנכסים אמריקניים בבחריין ובכווית וכן שיגורים של החות'ים לעבר תשתיות בסעודיה.",
     "axis": "איראן - ארה\"ב / המפרץ",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T23:32:16+00:00",
     "last_update_at": "2026-12-29T23:32:16+00:00",
     "what_is_not_verified": "היקף הפגיעה המדויק בנכסים בבחריין ובכווית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-mission-saudi-issues-security-alert-americans-middle-east",
       "published_at": "2026-12-29T23:32:16+00:00"
      }
     ],
     "places": [
      {
       "name": "ריאד, סעודיה",
       "lat": 24.6389,
       "lon": 46.716
      }
     ]
    },
    {
     "id": "IRAN-12300040-02",
     "title": "פגיעת קליע בלתי מזוהה במכלית במצר הורמוז",
     "summary": "סוכנות הסחר הימי הבריטית דיווחה על פגיעת עצם לא ידוע במכלית נפט בעת מעבר במצר הורמוז, ללא נפגעים בקרב אנשי הצוות וללא נזק סביבתי.",
     "axis": "מצר הורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T22:47:23+00:00",
     "last_update_at": "2026-12-29T22:47:23+00:00",
     "what_is_not_verified": "זהות הגורם המשגר וסוג החימוש שפגע במכלית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_ukmto_x",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/tanker-hit-projectile-strait-hormuz-ukmto-says",
       "published_at": "2026-12-29T22:47:23+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12300040-03",
     "title": "אזהרה איראנית לדרום קוריאה על הרחבת המשימה הימית בהורמוז",
     "summary": "משרד החוץ של איראן גינה את החלטת סיאול להרחיב את גזרת הפעילות של הכוח הימי שלה לעבר מצר הורמוז ודרום עומאן, והאשים אותה בשותפות לתוקפנות הצבאית של ארצות הברית.",
     "axis": "מצר הורמוז",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T22:48:43+00:00",
     "last_update_at": "2026-12-29T23:42:03+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/2026/12/29/iran-warns-seoul-over-expanding-naval-operations-near-strait-of-hormuz?traffic_source=rss",
       "published_at": "2026-12-29T23:42:03+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-warns-south-korea-over-decision-expand-naval-mission-near-hormuz",
       "published_at": "2026-12-29T22:58:18+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86363145/Iran-condemns-South-Korea-s-expanded-naval-mission-near-Hormuz",
       "published_at": "2026-12-29T22:48:43+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12300040-04",
     "title": "חשיפת מידע מודיעיני ישראלי בנוגע לאספקת כטב\"מים מאיראן לקובה",
     "summary": "גורמים חשפו כי ישראל העבירה לארצות הברית מידע מודיעיני בקיץ 2025, שלפיו איראן סיפקה לקובה כלי טיס בלתי מאוישים שעלולים לאיים על ארצות הברית ואחוזתו של טראמפ, מידע שלא אומת בידי המודיעין האמריקני.",
     "axis": "ישראל - ארה\"ב - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T21:46:27+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T21:46:27+00:00",
     "last_update_at": "2026-12-30T00:29:43+00:00",
     "what_is_not_verified": "אמיתות העברת הכטב\"מים מאיראן לקובה וההשפעה על ההחלטה האמריקנית לתקוף",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/sjc0os11zml",
       "published_at": "2026-12-30T00:29:43+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383968520",
       "published_at": "2026-12-29T23:21:44+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/reuters-trump-was-briefed-israeli-intelligence-asserting-cuba-drone",
       "published_at": "2026-12-29T22:44:23+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/usa/article/22171848",
       "published_at": "2026-12-29T22:08:57+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/exclusive-trump-was-briefed-israeli-intelligence-asserting-cuba-drone-threat",
       "published_at": "2026-12-29T21:46:27+00:00"
      }
     ],
     "places": [
      {
       "name": "הוואנה, קובה",
       "lat": 23.1353,
       "lon": -82.359
      },
      {
       "name": "מאר-א-לאגו, ארצות הברית",
       "lat": 26.677,
       "lon": -80.0379
      }
     ]
    },
    {
     "id": "IRAN-12300040-05",
     "title": "האשמות אמריקניות באו\"ם על דמיון בין מערכות הנשק בקובה לנשק איראני",
     "summary": "שגריר ארצות הברית באו\"ם טען כי כלי הנשק באתר הצבאי שהותקף בקובה תואמים דגמים איראניים, בעוד קובה הכחישה החזקת נשק התקפי ונציג איראן גינה את הפעולה האמריקנית.",
     "axis": "הזירה הבינלאומית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T21:25:27+00:00",
     "last_update_at": "2026-12-29T22:54:02+00:00",
     "what_is_not_verified": "המצאות רכיבים ומערכות איראניות בפועל במתקן שהותקף",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/skz9eqwzqg",
       "published_at": "2026-12-29T22:54:02+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86363142/Iran-s-Ambassador-to-the-UN-US-military-aggression-against-Cuba",
       "published_at": "2026-12-29T22:44:08+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-envoy-un-alleges-cubas-weapons-mirror-iranian-designs",
       "published_at": "2026-12-29T21:25:27+00:00"
      }
     ],
     "places": [
      {
       "name": "ניו יורק, ארצות הברית",
       "lat": 40.7127,
       "lon": -74.006
      },
      {
       "name": "הוואנה, קובה",
       "lat": 23.1353,
       "lon": -82.359
      }
     ]
    },
    {
     "id": "IRAN-12300040-06",
     "title": "הגברת משלוחי נשק וכספים מאיראן למיליציית גדודי חזבאללה בעיראק",
     "summary": "איראן העבירה אמצעי לחימה, כולל רכיבים לטילים ולכטב\"מים, וכן מימון למיליציית גדודי חזבאללה בעיראק, כדי להתמודד עם ניסיונות ראש ממשלת עיראק לפרק את הקבוצה מנשקה.",
     "axis": "עיראק - מיליציות פרו-איראניות",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T15:46:31+00:00",
     "last_update_at": "2026-12-29T15:46:31+00:00",
     "what_is_not_verified": "כמויות הנשק והכספים המדויקות שהועברו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/exclusive-iran-boosts-arms-and-cash-iraqi-militia-ally-facing-government-pressure",
       "published_at": "2026-12-29T15:46:31+00:00"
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
     "id": "IRAN-12300040-07",
     "title": "הצהרות טראמפ על מצב הלחימה והמו\"מ מול איראן",
     "summary": "הנשיא טראמפ טען כי איראן נואשת לעסקה עקב פגיעה קשה בצבאה ובכלכלתה, אך ממתינה לחילופי השלטון בקונגרס בגלל איומי נקמה מצד המפלגה הדמוקרטית.",
     "axis": "איראן - ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T14:31:05+00:00",
     "last_update_at": "2026-12-30T00:00:00+00:00",
     "what_is_not_verified": "טענת טראמפ לגבי עמדתה האמיתית של איראן בנוגע לעסקה מיידית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/30/iran-war-live-trump-says-tehran-desperate-for-deal-yemen-fighting-rages?traffic_source=rss",
       "published_at": "2026-12-30T00:00:00+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136118",
       "published_at": "2026-12-29T14:45:19+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50837",
       "published_at": "2026-12-29T14:31:05+00:00"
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
     "id": "IRAN-12300040-08",
     "title": "עקיפת סנקציות נפט איראניות באמצעות איש עסקים מסינגפור",
     "summary": "איש עסקים ממוצא איראני פועל מסינגפור ומסייע בסחר נפט מאיראן לסין חרף קיומן של סנקציות כלכליות אמריקניות הנמשכות מעל עשור.",
     "axis": "סנקציות ונפט",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T19:10:35+00:00",
     "last_update_at": "2026-12-29T19:10:35+00:00",
     "what_is_not_verified": "היקף ההכנסות המדויק שנכנס לקופת איראן מהסחר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612291644",
       "published_at": "2026-12-29T19:10:35+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12300040-09",
     "title": "התייעצויות בממשל האמריקני לגבי תגובה לתקיפות במצר הורמוז",
     "summary": "בממשל האמריקני נערכים דיונים בנוגע לתגובה אפשרית לפגיעות במכליות נפט במצר הורמוז וחשש מהתרחבות התקיפות למדינות המפרץ, במקביל למפגש מתוכנן בין ראש המל\"ל הישראלי לסגן הנשיא ואנס.",
     "axis": "איראן - ארה\"ב - ישראל",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T20:18:40+00:00",
     "last_update_at": "2026-12-29T20:18:40+00:00",
     "what_is_not_verified": "יעדי התקיפה המדויקים שנשקלים על ידי הממשל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/22171224",
       "published_at": "2026-12-29T20:18:40+00:00"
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
     "id": "IRAN-12300040-10",
     "title": "התבטאות יו\"ר הפרלמנט האיראני על חיסול בכיר חזבאללה בידי ישראל",
     "summary": "יו\"ר הפרלמנט האיראני הצהיר כי לחזבאללה עומדת הזכות המלאה לבצע תגובה מרתיעה ונחרצת נגד ישראל בעקבות הריגתו של בכיר הארגון מוחמד שרף.",
     "axis": "ישראל - חזבאללה - איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T06:47:01+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T06:47:01+00:00",
     "last_update_at": "2026-12-29T06:47:01+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136087",
       "published_at": "2026-12-29T06:47:01+00:00"
      }
     ],
     "places": [
      {
       "name": "טהרן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    }
   ],
   "not_verified": [
    "נכונות המודיעין הישראלי שלפיו איראן סיפקה בפועל כטב\"מים לקובה שיועדו לפגוע באחוזת מאר-א-לאגו",
    "הטענה כי הנשק באתר הצבאי בקובה משקף מערכות איראניות",
    "זהות התוקפים שתקפו את מכלית הנפט במצר הורמוז",
    "טענת הנשיא טראמפ כי איראן נואשת להגיע להסכם מיידי וממתינה רק לשינויים בקונגרס",
    "היקף העברות הנשק והכספים שהועברו מאיראן למיליציות בעיראק"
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
     "value": 3.3195,
     "unit": "ILS",
     "change_pct": -0.16,
     "source_id": "src_ecb",
     "as_of": "2026-12-29T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ארצות הברית",
     "declared": [
      "הגנה על חופש השיט והספנות המסחרית",
      "הגנה על אנשי ממשל ומתקנים אמריקניים במזרח התיכון",
      "מניעת התבססות איומי כטב\"מים וטילים מצד שלוחות איראניות וגורמים עוינים"
     ],
     "inferred": [
      "הפלת המשטר בטהרן או הבאתו להסכם כניעה בתנאים אמריקניים",
      "בלימת היכולות הגרעיניות והתעשיות הצבאיות של איראן",
      "סיום המערכה הצבאית לפני כניסת הקונגרס החדש לתפקידו"
     ],
     "forecast": [
      "המשך פעולות תגמול אוויריות ממוקדות במקרה של המשך תקיפת מכליות",
      "הגברת האכיפה והלחץ הכלכלי על מנגנוני הברחת הנפט של איראן"
     ]
    },
    {
     "actor": "איראן",
     "declared": [
      "התנגדות לנוכחות כוחות זרים במצר הורמוז וראייתם כשותפות לתוקפנות אמריקנית",
      "גינוי פעולות צבאיות של ארצות הברית כהפרה של הדין הבינלאומי",
      "תמיכה מלאה בזכות השלוחות והארגונים להגיב לפעולות ישראל"
     ],
     "inferred": [
      "משיכת זמן והישרדות כלכלית עד להקלת הלחץ הפוליטי בוושינגטון",
      "שימור רשת המיליציות האזוריות בעיראק ובאזור כמנוף הרתעה",
      "שיבוש תנועת הנפט במפרץ כאמצעי לחץ נגדי על כלכלת המערב"
     ],
     "forecast": [
      "המשך העברות נשק חשאיות למיליציות בעיראק",
      "שימוש בפעולות עקיפות או בלתי מזוהות נגד כלי שיט בנתיבי השיט הבינלאומיים"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "פעולה נחרצת נגד כל איום מתהווה מצד שלוחות איראן",
      "סיכול התעצמות צבאית ופרויקטים לפיתוח אמצעי לחימה בלתי קונבנציונליים"
     ],
     "inferred": [
      "דחיפת ארצות הברית להמשך ואף להחרפת הלחץ הצבאי הישיר על איראן",
      "ניתוק הקשר המבצעי והלוגיסטי בין טהרן לחיזבאללה והמיליציות באזור",
      "פגיעה שיטתית בצמרת הפיקוד של ארגוני הפרוקסי של איראן"
     ],
     "forecast": [
      "המשך סיכולים ממוקדים ותקיפות עומק נגד מטרות והתעצמות שלוחות איראן",
      "תיאום ביטחוני הדוק עם הממשל האמריקני לגבי יעדי תקיפה נוספים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2026/12/30/iran-war-live-trump-says-tehran-desperate-for-deal-yemen-fighting-rages?traffic_source=rss",
     "accessed_at": "2026-12-30T00:40:51+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/exclusive-iran-boosts-arms-and-cash-iraqi-militia-ally-facing-government-pressure",
     "accessed_at": "2026-12-30T00:40:51+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612291644",
     "accessed_at": "2026-12-30T00:40:51+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86363142/Iran-s-Ambassador-to-the-UN-US-military-aggression-against-Cuba",
     "accessed_at": "2026-12-30T00:40:51+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/geopolitics/article/22171224",
     "accessed_at": "2026-12-30T00:40:51+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-envoy-un-alleges-cubas-weapons-mirror-iranian-designs",
     "accessed_at": "2026-12-30T00:40:51+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/136087",
     "accessed_at": "2026-12-30T00:40:51+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50837",
     "accessed_at": "2026-12-30T00:40:51+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383968520",
     "accessed_at": "2026-12-30T00:40:51+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/skz9eqwzqg",
     "accessed_at": "2026-12-30T00:40:51+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-29T09:58:28+00:00",
  "changes": {
   "IRAN-12300040-01": {
    "kind": "new"
   },
   "IRAN-12300040-02": {
    "kind": "new"
   },
   "IRAN-12300040-03": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "התרחבות הפריסה הימית של דרום קוריאה בקרבת מצר הורמוז",
    "score": 0.65
   },
   "IRAN-12300040-04": {
    "kind": "new"
   },
   "IRAN-12300040-05": {
    "kind": "new"
   },
   "IRAN-12300040-06": {
    "kind": "new"
   },
   "IRAN-12300040-07": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "הצהרות טראמפ על הלחימה והשליטה בנתיבי הנפט",
    "score": 0.65
   },
   "IRAN-12300040-08": {
    "kind": "possible",
    "prev": "מצור ימי אמריקאי על מכליות נפט איראניות",
    "score": 0.467
   },
   "IRAN-12300040-09": {
    "kind": "possible",
    "prev": "פגיעות במכליות נפט וכלי שיט במצר הורמוז",
    "score": 0.467
   },
   "IRAN-12300040-10": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "התייחסות יו\"ר הפרלמנט האיראני לחיסול בכיר בחזבאללה",
    "score": 1.0
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-30T0041__ukraine-202612300041.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-30T00:41:52+00:00",
   "window": {
    "from": "2026-12-29T00:41:52+00:00",
    "to": "2026-12-30T00:41:52+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612300041"
   },
   "summary": "רוסיה ממשיכה בלחץ צבאי כבד נגד תשתיות ועורף הערים באוקראינה באמצעות מתקפות כטב\"מים וטילים בליסטיים לעבר קייב ומחוזות נוספים, ערב כניסתה לתוקף של הפסקת אש זמנית לשנה החדשה. מנגד, אוקראינה מקדמת יוזמות ייצור נשק משותפות עם שותפיה האירופיים ומגייסת טילי יירוט נוספים תוך היערכות להמשך הלחימה. במקביל, שני הצדדים נערכים למימוש עסקת חילופי שבויים רחבת היקף הכוללת כ-1,400 בני אדם.",
   "fronts": [
    {
     "name": "קייב ועורף התשתיות של אוקראינה",
     "status": "מתקפות טילים וכטב\"מים רוסיים, פגיעה במבנים ושיבושים בתחבורה ובחשמל"
    },
    {
     "name": "מחוז חרקוב",
     "status": "תקיפות כטב\"מים רוסיות ממוקדות שגרמו לפציעת אזרחים"
    },
    {
     "name": "מחוז זפורוז'יה",
     "status": "לחימה מקומית ודיווחים על פגיעה באוטובוס אזרחי ונפגעים"
    },
    {
     "name": "מחוז דונצק",
     "status": "המשך קרבות קרקעיים עם טענות אוקראיניות לאבידות כבדות בצד הרוסי"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12300041-01",
     "title": "מתקפת טילים בליסטיים על קייב",
     "summary": "רוסיה שיגרה מתקפת טילים בליסטיים לעבר קייב שפגעה במבנה שירותים חברתיים והובילה לפציעת שלושה בני אדם, לצד דיווח על מטוסי הפצצה אסטרטגיים באוויר שעות ספורות לפני תחילת הפסקת האש של השנה החדשה.",
     "axis": "חזית האוויר והעורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T22:29:21+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T22:29:21+00:00",
     "last_update_at": "2026-12-29T23:18:46+00:00",
     "what_is_not_verified": "היקף הפגיעה המדויק ומספר מטוסי ההפצצה האסטרטגיים שהיו באוויר",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russia-attacks-kyiv-with-ballistic-missiles-strikes-building/",
       "published_at": "2026-12-29T23:18:46+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50851",
       "published_at": "2026-12-29T22:29:21+00:00"
      }
     ],
     "places": [
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      }
     ]
    },
    {
     "id": "UKRAINE-12300041-02",
     "title": "מתקפת כטב\"מים רוסית נרחבת על אוקראינה",
     "summary": "רוסיה שיגרה מאה ושלושים כלי טיס בלתי מאוישים מסוגים שונים, וחיל האוויר של אוקראינה הודיע על יירוט או שיבוש של 96 מהם, בעוד שנרשמו פגיעות בשבעה-עשר מוקדים שונים.",
     "axis": "חזית האוויר והעורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T16:58:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T16:58:00+00:00",
     "last_update_at": "2026-12-29T16:58:00+00:00",
     "what_is_not_verified": "מיקומי הפגיעות המדויקים של שבע-עשרה הפגיעות שנרשמו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_fc660cd58b186b12",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/29/8069966/",
       "published_at": "2026-12-29T16:58:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12300041-03",
     "title": "פגיעות כטב\"מים ופציעות במחוז חרקוב",
     "summary": "תקיפות של כלי טיס בלתי מאוישים רוסיים בעיר חרקוב ובעיר ליובוטין גרמו לפציעתם של שבעה אזרחים ולשריפה בגג בית מגורים.",
     "axis": "מחוז חרקוב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T18:14:00+00:00",
     "last_update_at": "2026-12-29T18:14:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_cf81a048358107d0",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/29/8069977/",
       "published_at": "2026-12-29T18:14:00+00:00"
      }
     ],
     "places": [
      {
       "name": "חרקוב, אוקראינה",
       "lat": 49.9923,
       "lon": 36.231
      },
      {
       "name": "ליובוטין, אוקראינה",
       "lat": 49.9436,
       "lon": 35.9185
      }
     ]
    },
    {
     "id": "UKRAINE-12300041-04",
     "title": "הפסקות חשמל נרחבות במחוז אודסה",
     "summary": "במהלך התרעת תקיפה אווירית אירעו הפסקות חשמל נרחבות ברחבי אודסה ובסביבתה, וצוותי האנרגיה פעלו להשבת האספקה.",
     "axis": "חזית האוויר והעורף האוקראיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T21:58:00+00:00",
     "last_update_at": "2026-12-29T21:58:00+00:00",
     "what_is_not_verified": "סיבת הפסקות החשמל – האם נבעו מפגיעה ישירה או מניתוק חירום מונע",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_ukrinform",
       "url": "https://www.ukrinform.net/rubric-ato/4200119-widespread-power-cuts-hit-odesa-region-during-air-raid-alert-as-energy-workers-race-to-restore-supply.html",
       "published_at": "2026-12-29T21:58:00+00:00"
      }
     ],
     "places": [
      {
       "name": "אודסה, אוקראינה",
       "lat": 46.4843,
       "lon": 30.7323
      }
     ]
    },
    {
     "id": "UKRAINE-12300041-05",
     "title": "אוקראינה מזהירה ממתקפת טילים רוסית נרחבת ערב הפסקת האש",
     "summary": "נשיא אוקראינה ושר החוץ שלו התריעו על פי מידע מודיעיני כי רוסיה נערכת למתקפה מסיבית הכוללת עשרות טילים נגד תשתיות קריטיות ואנרגיה, רגע לפני כניסת הפסקת האש של השנה החדשה לתוקף.",
     "axis": "מדיני-ביטחוני",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T17:32:00+00:00",
     "last_update_at": "2026-12-29T19:58:00+00:00",
     "what_is_not_verified": "עיתוי השיגור המדויק ומספר הטילים בפועל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_300049a8f42117b8",
       "url": "https://www.ukrinform.net/rubric-ato/4200101-zelensky-warns-russia-is-preparing-new-attack-says-coming-night-and-day-could-be-very-difficult.html",
       "published_at": "2026-12-29T19:58:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_300049a8f42117b8",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/29/8069984/",
       "published_at": "2026-12-29T19:16:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_300049a8f42117b8",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/29/8069969/",
       "published_at": "2026-12-29T17:32:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12300041-06",
     "title": "הסכם על עסקת חילופי שבויים רחבה",
     "summary": "רוסיה ואוקראינה צפויות לבצע עסקת חילופי שבויים הכוללת שבע מאות שבויים מכל צד בימים האחרונים של חודש דצמבר, בהמשך לשחרורים קודמים בתיווך אמריקני.",
     "axis": "משא ומתן וסוגיות הומניטריות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T11:46:28+00:00",
     "last_update_at": "2026-12-29T18:54:59+00:00",
     "what_is_not_verified": "מועד הביצוע הסופי והאם כל שבע מאות השבויים מכל צד יוחלפו בפועל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-war-latest-putin-has-no-intention-of-ending-war-in-next-2-years-ukraines-drone-forces-commander-says/",
       "published_at": "2026-12-29T18:54:59+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-russia-to-exchange-1-400-pows-on-last-december-days-trump-says/",
       "published_at": "2026-12-29T18:22:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50834",
       "published_at": "2026-12-29T11:46:28+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12300041-07",
     "title": "הקצאת מיליארד אירו מהאיחוד האירופי לייצור נשק משותף באוקראינה",
     "summary": "ממשלת אוקראינה אישרה הסכם להפניית מיליארד אירו מתוך הלוואת האיחוד האירופי לטובת ייצור אמצעי לחימה ומערכות הגנה בשיתוף חברות בינלאומיות.",
     "axis": "סיוע צבאי ורכש",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T18:50:00+00:00",
     "last_update_at": "2026-12-29T20:50:03+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "fh_661312340deb1763",
       "url": "https://tass.com/world/2243139",
       "published_at": "2026-12-29T20:50:03+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_661312340deb1763",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/29/8069981/",
       "published_at": "2026-12-29T18:50:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12300041-08",
     "title": "השגת הסכמות לאספקת טילי פטריוט נוספים לאוקראינה",
     "summary": "שר החוץ של אוקראינה הודיע כי נשיא המדינה הגיע להסכמות עם מספר מדינות על אספקת טילי יירוט נוספים למערכות הגנה אווירית, כולל פטריוט.",
     "axis": "סיוע צבאי ורכש",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T17:32:00+00:00",
     "last_update_at": "2026-12-29T20:22:19+00:00",
     "what_is_not_verified": "זהות המדינות המספקות וכמות הטילים המדויקת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2243133",
       "published_at": "2026-12-29T20:22:19+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/29/8069969/",
       "published_at": "2026-12-29T17:32:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12300041-09",
     "title": "תרומת קטרים לאוקראינה ממדינות אירופיות",
     "summary": "צ'כיה, אסטוניה ושוודיה העבירו קטרי רכבת לאוקראינה במטרה לתמוך בתשתיות הרכבת הפגועות מתקיפות רוסיות.",
     "axis": "סיוע בינלאומי ותשתיות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T21:08:18+00:00",
     "last_update_at": "2026-12-29T21:08:18+00:00",
     "what_is_not_verified": "מספר הקטרים שהועברו בפועל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_97c7ea8eaae43743",
       "url": "https://kyivindependent.com/ukraines-european-allies-donate-locomotives-as-russia-targets-railway-infrastructure/",
       "published_at": "2026-12-29T21:08:18+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12300041-10",
     "title": "טענה לתקיפה אוקראינית על אוטובוס במחוז זפורוז'יה",
     "summary": "משרד הבריאות האזורי דיווח כי שני בני אדם נהרגו ושתים-עשרה נפצעו, בהם ילד, בעקבות תקיפה שיוחסה לכוחות אוקראינה נגד אוטובוס.",
     "axis": "מחוז זפורוז'יה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T19:35:13+00:00",
     "last_update_at": "2026-12-29T19:35:13+00:00",
     "what_is_not_verified": "אחריות כוחות אוקראינה לתקיפה לא אומתה ממקור עצמאי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "fh_ecf6ed1154861c32",
       "url": "https://tass.com/defense/2243123",
       "published_at": "2026-12-29T19:35:13+00:00"
      }
     ],
     "places": [
      {
       "name": "מחוז זפורוז'יה, אוקראינה",
       "lat": 46.4609,
       "lon": 34.8643
      }
     ]
    },
    {
     "id": "UKRAINE-12300041-11",
     "title": "השקת יוזמת 'קו ראשון' לעידוד כניעת חיילים רוסים",
     "summary": "פרויקט ממשלתי אוקראיני ויחידת סער מחיל היבשה השיקו יוזמה משותפת המיועדת להקל על כניעת חיילים רוסים בתנאי לוחמת רחפנים וכטב\"מים.",
     "axis": "חזית המגע והלוחמה הפסיכולוגית",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T23:36:00+00:00",
     "last_update_at": "2026-12-29T23:36:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_653783bf580f83ed",
       "url": "https://www.ukrinform.net/rubric-ato/4199786-ukraine-launches-first-line-initiative-to-help-russian-troops-surrender-amid-drone-warfare.html",
       "published_at": "2026-12-29T23:36:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12300041-12",
     "title": "אזהרת ביון החוץ הרוסי לפולין ורומניה",
     "summary": "שירות ביון החוץ של רוסיה פרסם אזהרה שלפיה פולין ורומניה עלולות לשמש מטרה לתקיפות רוסיות במקרה של עימות ישיר עם נאט\"ו, בעקבות מגעים להצבת מכ\"מים להתרעה על טילים מעל אוקראינה.",
     "axis": "הזירה האזורית ונאט\"ו",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T17:31:28+00:00",
     "last_update_at": "2026-12-29T17:31:28+00:00",
     "what_is_not_verified": "קיומם של הסכמים להצבת המכ\"מים והאם התקבלה החלטה מבצעית לתקוף",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_svr",
       "url": "https://t.me/alexmehacarmel/50841",
       "published_at": "2026-12-29T17:31:28+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12300041-13",
     "title": "רוסיה מזהירה מפרובוקציות בחבל טרנסניסטריה",
     "summary": "סגן שר החוץ של רוסיה הצהיר כי ארצו ערוכה לכל תרחיש בנוגע לחבל טרנסניסטריה וכי פרובוקציות מצד קייב או קישינב ייתקלו בתגובה קשה.",
     "axis": "גזרת מולדובה וטרנסניסטריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T22:35:53+00:00",
     "last_update_at": "2026-12-29T22:35:53+00:00",
     "what_is_not_verified": "קיומן של פרובוקציות מתוכננות בפועל",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "fh_d8dbb2092ba6d75e",
       "url": "https://tass.com/politics/2243147",
       "published_at": "2026-12-29T22:35:53+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת רוסיה בדבר תקיפה אוקראינית מכוונת על אוטובוס אזרחי בזפורוז'יה",
    "היקף האבידות של כוחות רוסיה במחוז דונצק המבוסס על יירוט קשר",
    "מימושה המלא של עסקת חילופי 1,400 השבויים במועד המתוכנן",
    "פרטי ומועדי אספקת טילי הפטריוט הנוספים שהוכרזו",
    "דיווחים על היערכות לשיגור מדויק של שבעים טילים לקראת הפסקת האש",
    "כוונת נאט\"ו להציב מכ\"מים מבצעיים בפולין וברומניה לגילוי מעל אוקראינה"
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
     "value": 1.0662,
     "unit": "USD",
     "change_pct": -0.14,
     "source_id": "src_ecb",
     "as_of": "2026-12-29T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "הגנה על התשתיות האנרגטיות והתחבורתיות מפני תקיפות אוויריות רוסיות",
      "הרחבת ייצור נשק וטילים בשיתוף חברות אירופיות מכספי הלוואת האיחוד האירופי",
      "השבת כלל השבויים והחטופים במסגרת עסקאות חילופין"
     ],
     "inferred": [
      "התשה מתמשכת של הכוחות הרוסיים בחזית ועידוד עריקה וכניעה של חיילי האויב",
      "מניעת ניצול הפסקות האש הקצרות על ידי רוסיה להתחמשות והערכות מחודשת"
     ],
     "forecast": [
      "המשך הישענות על הגנה אווירית ודרישה לסנקציות אירופיות נוספות על מוסקבה",
      "מאמץ לשמר את הסיוע הצבאי הבינלאומי במקביל ללחימה מתמשכת בחודשים הקרובים"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "תגובה קשה לכל שינוי או איום בגזרת טרנסניסטריה",
      "אזהרת מדינות נאט\"ו מפני הצבת מערכות מעקב ומכ\"ם הפועלות במרחב האוקראיני"
     ],
     "inferred": [
      "פגיעה שיטתית ברשת החשמל והגשרים באוקראינה לשם שבירת כושר העמידה האזרחי והכלכלי",
      "הפעלת לחץ צבאי מקסימלי לפני כניסתן לתוקף של הפוגות והפסקות אש זמניות",
      "המשך הניסיונות להשתלט על מחוזות מזרח אוקראינה"
     ],
     "forecast": [
      "המשך תקיפות מרוכזות של נחילי כטב\"מים וטילים מדויקים נגד מוקדי תשתית",
      "החרפת הרטוריקה המאיימת כלפי שכנותיה של אוקראינה החברות בברית נאט\"ו"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/ukraines-european-allies-donate-locomotives-as-russia-targets-railway-infrastructure/",
     "accessed_at": "2026-12-30T00:41:52+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/29/8069969/",
     "accessed_at": "2026-12-30T00:41:52+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/politics/2243147",
     "accessed_at": "2026-12-30T00:41:52+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50841",
     "accessed_at": "2026-12-30T00:41:52+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4199786-ukraine-launches-first-line-initiative-to-help-russian-troops-surrender-amid-drone-warfare.html",
     "accessed_at": "2026-12-30T00:41:52+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-29T09:59:26+00:00",
  "changes": {
   "UKRAINE-12300041-01": {
    "kind": "possible",
    "prev": "הפסקות חשמל במחוזות קייב, חרקוב, סומי ופולטבה",
    "score": 0.633
   },
   "UKRAINE-12300041-02": {
    "kind": "new"
   },
   "UKRAINE-12300041-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "תקיפות כטב\"מים רוסיות קטלניות בחרקוב ובסומי",
    "score": 0.817
   },
   "UKRAINE-12300041-04": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "פגיעות במחסנים ומתקן אנרגיה במחוז אודסה",
    "score": 0.817
   },
   "UKRAINE-12300041-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מתקפת כלי טיס בלתי מאוישים רוסית נרחבת על אוקראינה ופגיעה באתרי תשתית",
    "score": 0.65
   },
   "UKRAINE-12300041-06": {
    "kind": "new"
   },
   "UKRAINE-12300041-07": {
    "kind": "new"
   },
   "UKRAINE-12300041-08": {
    "kind": "new"
   },
   "UKRAINE-12300041-09": {
    "kind": "new"
   },
   "UKRAINE-12300041-10": {
    "kind": "possible",
    "prev": "תקיפה רוסית על מבני מגורים ומפעל בזפוריז'יה",
    "score": 0.633
   },
   "UKRAINE-12300041-11": {
    "kind": "new"
   },
   "UKRAINE-12300041-12": {
    "kind": "new"
   },
   "UKRAINE-12300041-13": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-30T0045__north-202612300045.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-30T00:45:23+00:00",
   "window": {
    "from": "2026-12-29T00:45:23+00:00",
    "to": "2026-12-30T00:45:23+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "north-202612300045"
   },
   "summary": "הגזרה הצפונית מאופיינת בהמשך חיכוך צבאי פעיל לצד מתיחות פנימית גוברת בלבנון ובסוריה. צה\"ל ממשיך לבצע תקיפות אוויריות וארטילריות בדרום לבנון ולנהל מערכה נגד התעצמות חיזבאללה ויכולותיו האסטרטגיות. במקביל, בתוך לבנון מורגשת תסיסה אזרחית ופוליטית סביב מעמדו של חיזבאללה ונשקו, בעוד בסוריה מתמודדים השלטונות החדשים עם אתגרי שיקום וריבונות מול תקיפות צבאיות והשפעות זרות.",
   "fronts": [
    {
     "name": "דרום לבנון",
     "status": "פעילה עם תקיפות אוויריות וירי ארטילרי ישראלי"
    },
    {
     "name": "ביירות והפנים הלבנוני",
     "status": "מתיחות פנימית, חסימות כבישים ומחלוקת על נשק חיזבאללה"
    },
    {
     "name": "סוריה והגבול",
     "status": "עיסוק באזורי חיץ, מעורבות דיפלומטית טורקית ומתיחות ביטחונית מתמשכת"
    }
   ],
   "events": [
    {
     "id": "NORTH-12300045-01",
     "title": "תקיפות חיל האוויר הישראלי בדרום לבנון",
     "summary": "מטוסי קרב ישראליים תקפו יעדים בפאתי העיירות עיטרון, מיס אל-ג'בל ומחיביב בדרום לבנון, לצד ירי ארטילרי באזור ג'בל עלי א-טאהר.",
     "axis": "ישראל - לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T14:59:01+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T14:59:01+00:00",
     "last_update_at": "2026-12-29T15:20:14+00:00",
     "what_is_not_verified": "אין אימות עצמאי לנזק או לתוצאות התקיפות בשטח מעבר לדיווחים המקומיים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/169257/",
       "published_at": "2026-12-29T15:20:14+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136119",
       "published_at": "2026-12-29T14:59:01+00:00"
      }
     ],
     "places": [
      {
       "name": "עיטרון, לבנון",
       "lat": 33.1164,
       "lon": 35.4715
      }
     ]
    },
    {
     "id": "NORTH-12300045-02",
     "title": "תקרית ירי והפעלת כלי טיס בלתי מאויש בדרום לבנון",
     "summary": "כלי טיס בלתי מאויש ישראלי התפוצץ מעל בית בדרום לבנון, וכוחות צה\"ל ביצעו ירי ארטילרי וירי מקלעים בפאתי נבטיה אל-פוקא וזוטר א-שרקיה.",
     "axis": "ישראל - לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T12:13:56+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T12:13:56+00:00",
     "last_update_at": "2026-12-29T12:13:56+00:00",
     "what_is_not_verified": "היקף הנזק ונסיבות פיצוץ הרחפן לא אומתו באופן רשמי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/israeli-drone-explodes-over-home-in-southern-lebanon-as-army-shells-outskirts-of-2-towns/4174645",
       "published_at": "2026-12-29T12:13:56+00:00"
      }
     ],
     "places": [
      {
       "name": "נבטיה אל-פוקא, לבנון",
       "lat": 33.3619,
       "lon": 35.4987
      }
     ]
    },
    {
     "id": "NORTH-12300045-03",
     "title": "פיצוץ במבנה ברובע הדאחייה בביירות",
     "summary": "פיצוץ עז אירע בשכונת מאדי ברובע הדאחייה בביירות. בעוד מקורות ביטחוניים דיווחו על נפגעים וטענו כי המקום שימש לייצור אמל\"ח, בחיזבאללה טענו שמדובר בשריפה במפעל נעליים ללא נפגעים ושלא בוצעה תקיפה ישראלית.",
     "axis": "לבנון - פנים / חיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T16:43:45+00:00",
     "last_update_at": "2026-12-29T21:32:58+00:00",
     "what_is_not_verified": "סיבת הפיצוץ (מתקן רחפנים, חבלה או שריפת חומרים דליקים במפעל נעליים) ומספר הנפגעים שנויים במחלוקת מוחלטת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_c894d0a99f0827ec",
       "url": "https://t.me/alexmehacarmel/50850",
       "published_at": "2026-12-29T21:32:58+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_c894d0a99f0827ec",
       "url": "https://english.almanar.com.lb/article/169402/",
       "published_at": "2026-12-29T19:18:17+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_c894d0a99f0827ec",
       "url": "https://t.me/abualiexpress/136128",
       "published_at": "2026-12-29T17:40:37+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "fh_c894d0a99f0827ec",
       "url": "https://www.ynet.co.il/news/article/hjs11hu11g7g",
       "published_at": "2026-12-29T16:43:45+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12300045-04",
     "title": "חסימות כבישים והפגנות של תומכי חיזבאללה בביירות",
     "summary": "תומכי חיזבאללה חסמו צירים מרכזיים בביירות באמצעות הבערת צמיגים, כולל את גשר רינג, במחאה על הלחצים לפירוק הארגון מנשקו והחלטת ממשלת לבנון בעניין פיצוץ דהר אל-בידר.",
     "axis": "לבנון - פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-29T18:46:03+00:00",
     "last_update_at": "2026-12-29T21:39:58+00:00",
     "what_is_not_verified": "מידת השפעת החסימות על תנועת התחבורה הכוללת והיקף פריסת צבא לבנון מעבר לשימוש באמצעים לפיזור הפגנות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/29/hezbollah-supporters-block-beirut-roads-over-push-to-disarm-group?traffic_source=rss",
       "published_at": "2026-12-29T21:39:58+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/middle-east/hezbollah-supporters-block-beirut-s-ring-bridge-with-burning-tires-in-fresh-protest/4175036",
       "published_at": "2026-12-29T18:46:03+00:00"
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
     "id": "NORTH-12300045-05",
     "title": "גיבוש תוכנית גיבוי תעופתית בין סוריה ללבנון",
     "summary": "רשויות התעופה האזרחית של סוריה ולבנון סיכמו על תוכנית חירום שתאפשר לחברות תעופה לבנוניות לפעול מנמל התעופה הבינלאומי בדמשק במקרה של שיבוש הפעילות בנמל התעופה בביירות.",
     "axis": "סוריה - לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-28T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T08:50:34+00:00",
     "last_update_at": "2026-12-29T08:50:34+00:00",
     "what_is_not_verified": "מועד יישום בפועל של התוכנית והאם החלו כבר הכנות מעשיות להעברת צוותים לדמשק.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/syria-lebanon-agree-on-damascus-backup-plan-for-beirut-flights/",
       "published_at": "2026-12-29T08:50:34+00:00"
      }
     ],
     "places": [
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      },
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      }
     ]
    },
    {
     "id": "NORTH-12300045-06",
     "title": "הצהרת טורקיה בגנות תקיפות ישראל בסוריה",
     "summary": "ראש מערך ההסברה הטורקי גינה את תקיפות ישראל בסוריה וכינה אותן חסרות אחריות, תוך הדגשת המחויבות של אנקרה לשלמותה הטריטוריאלית ולשיקומה של סוריה.",
     "axis": "טורקיה - ישראל - סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T11:05:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T11:05:00+00:00",
     "last_update_at": "2026-12-29T14:16:38+00:00",
     "what_is_not_verified": "אין פירוט לגבי פעולות מעשיות שטורקיה מתכוונת לנקוט בעקבות ההצהרות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.aa.com.tr/en/turkiye/turkiye-prioritizes-syrias-unity-stability-and-reconstruction-communications-director/4174813",
       "published_at": "2026-12-29T14:16:38+00:00"
      },
      {
       "source_id": "src_dailysabah",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.dailysabah.com/politics/top-turkish-official-slams-israeli-attacks-on-syria/news",
       "published_at": "2026-12-29T11:05:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12300045-07",
     "title": "דיווח על מגעים להסדרי ביטחון ונסיגה ישראלית חלקית בסוריה",
     "summary": "גורמים אמריקניים טענו כי ראש הממשלה הישראלי מוכן לבחון נסיגה חלקית מאזורים בסוריה בתמורה לקביעת הסדרי ביטחון, במקביל לכוונת ועדת החוץ והביטחון לדון בנושא אזור החיץ.",
     "axis": "ישראל - סוריה",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-29T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-29T14:57:24+00:00",
     "last_update_at": "2026-12-29T22:09:06+00:00",
     "what_is_not_verified": "נכונות הדיווח ממקורות אמריקניים ופרטי ההסדרים המדויקים שמוצעים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95522",
       "published_at": "2026-12-29T22:09:06+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1403669",
       "published_at": "2026-12-29T14:57:24+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מהות הפיצוץ ברובע הדאחייה: האם מדובר בתקלה במפעל רחפנים, חבלה מכוונת, או שריפה במפעל נעליים מקומי.",
    "מספר הנפגעים המדויק בפיצוץ בביירות (דיווחים על שבעה הרוגים מול הכחשה מוחלטת של חיזבאללה).",
    "דיווחים על נכונות ישראלית לסגת באופן חלקי מסוריה תמורת הסדרי ביטחון.",
    "ההערכות בדבר ניסיונות חיזבאללה לגייס מומחי נשק כימי מסוריה."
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
     "value": 3.3195,
     "unit": "ILS",
     "change_pct": -0.16,
     "source_id": "src_ecb",
     "as_of": "2026-12-29T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "ישראל",
     "declared": [
      "תקיפת כל איום מתהווה ומניעת התעצמות אויבים בזירה הצפונית."
     ],
     "inferred": [
      "שימור חופש פעולה מבצעי בלבנון ובסוריה, פגיעה בשרשרת הפיקוד והחימוש של חיזבאללה ועיצוב מחדש של גבולות הביטחון."
     ],
     "forecast": [
      "המשך סיכולים ממוקדים ותקיפות תשתית תוך ניהול מגעים להסדרי ביטחון באזורי החיץ."
     ]
    },
    {
     "actor": "חיזבאללה",
     "declared": [
      "דחיית כל מהלך לפירוק נשק הארגון והתנגדות ללחצים המדיניים והשיפוטיים בלבנון.",
      "הכחשת פעילות צבאית או נפגעים באירוע הפיצוץ בביירות."
     ],
     "inferred": [
      "שימור כוחו הצבאי והפוליטי בלבנון, מניעת כניסת גורמי ביטחון רשמיים למעוזיו ושיקום יכולות שנפגעו."
     ],
     "forecast": [
      "המשך הפעלת לחץ רחוב והפגנות פנימיות בלבנון כדי לסכל יוזמות לפירוק מנשק."
     ]
    },
    {
     "actor": "טורקיה",
     "declared": [
      "שמירה על שלמותה הטריטוריאלית, יציבותה ושיקומה של סוריה, לצד שלילת טרור.",
      "גינוי תקיפות ישראל בסוריה כפעולות חסרות אחריות."
     ],
     "inferred": [
      "חיזוק מעמדה כגורם מפתח בקביעת עתידה המדיני של סוריה והגבלת הפעילות הישראלית במרחב."
     ],
     "forecast": [
      "המשך פעילות דיפלומטית לביסוס השפעתה בסוריה תוך ביקורת רטורית על פעולות ישראל."
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/video/newsfeed/2026/12/29/hezbollah-supporters-block-beirut-roads-over-push-to-disarm-group?traffic_source=rss",
     "accessed_at": "2026-12-30T00:45:23+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/169402/",
     "accessed_at": "2026-12-30T00:45:23+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/turkiye/turkiye-prioritizes-syrias-unity-stability-and-reconstruction-communications-director/4174813",
     "accessed_at": "2026-12-30T00:45:23+00:00"
    },
    {
     "source_id": "src_dailysabah",
     "url": "https://www.dailysabah.com/politics/top-turkish-official-slams-israeli-attacks-on-syria/news",
     "accessed_at": "2026-12-30T00:45:23+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/syria-lebanon-agree-on-damascus-backup-plan-for-beirut-flights/",
     "accessed_at": "2026-12-30T00:45:23+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1403669",
     "accessed_at": "2026-12-30T00:45:23+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/136128",
     "accessed_at": "2026-12-30T00:45:23+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50850",
     "accessed_at": "2026-12-30T00:45:23+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95522",
     "accessed_at": "2026-12-30T00:45:23+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/hjs11hu11g7g",
     "accessed_at": "2026-12-30T00:45:23+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-29T10:05:38+00:00",
  "changes": {
   "NORTH-12300045-01": {
    "kind": "new"
   },
   "NORTH-12300045-02": {
    "kind": "new"
   },
   "NORTH-12300045-03": {
    "kind": "possible",
    "prev": "פיצוצים עזים במחסן בדאחייה של ביירות",
    "score": 0.467
   },
   "NORTH-12300045-04": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "הפגנות וחסימת צירים סביב נמל התעופה בביירות",
    "score": 0.817
   },
   "NORTH-12300045-05": {
    "kind": "new"
   },
   "NORTH-12300045-06": {
    "kind": "possible",
    "prev": "שיחות תיאום דיפלומטיות בין שרי החוץ של סעודיה, טורקיה וסוריה",
    "score": 0.467
   },
   "NORTH-12300045-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "assessment",
    "prev": "הכחשת מגעים לנסיגה ישראלית מסוריה לצד מאמצי תיווך",
    "score": 0.65
   }
  }
 }
};
