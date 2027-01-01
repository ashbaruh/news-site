/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2027-01-01T0050__yemen-202701010050.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2027-01-01T00:50:25+00:00",
   "window": {
    "from": "2026-12-31T00:50:25+00:00",
    "to": "2027-01-01T00:50:25+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "yemen-202701010050"
   },
   "summary": "הלחימה בין כוחות הממשלה התימנית והקואליציה לבין החות'ים מחריפה ביבשה ובים, כאשר החות'ים מעמיקים את המצור וההפגזות במחוז תעז לצד פיזור מוקשים ימיים נסחפים בדרום הים האדום. במקביל נרשמה הסלמה בעימות מול סעודיה שכללה שיגור טילים וכלי טיס בלתי מאוישים לעבר יעדים בריאד ובמערב הממלכה. כוחות הקואליציה וממשלת תימן פועלים ליירוט האיומים באוויר ובים, ומנסים לקדם עריקה משורות החות'ים באמצעות חידוש הצעת חנינה.",
   "fronts": [
    {
     "name": "חזית מחוז תעז",
     "status": "קרבות עזים, מצור מתמשך, ירי צלפים מהר אל-ערוס והפגזות ארטילריות על אזרחים"
    },
    {
     "name": "חזית דרום הים האדום",
     "status": "איום על נתיבי השיט באמצעות מוקשים ימיים נסחפים וסירות נפץ, ופעולות סיכול של הקואליציה"
    },
    {
     "name": "חזית סעודיה - תימן",
     "status": "שיגור טילי שיוט, טילים בליסטיים וכטב\"מים לעבר ריאד ומערב הממלכה לצד יירוטים של הקואליציה"
    }
   ],
   "events": [
    {
     "id": "YEMEN-01010050-01",
     "title": "יירוט טיל שיוט, כלי טיס בלתי מאוישים וסירת נפץ ששוגרו על ידי החות'ים לעבר סעודיה והים האדום",
     "summary": "הקואליציה בראשות סעודיה הודיעה כי יירטה והשמידה טיל שיוט וכלי טיס בלתי מאויש ששוגרו לכיוון אזור ריאד, כלי טיס בלתי מאויש נוסף לעבר מערב הממלכה, וכן סירת נפץ בלתי מאוישת במרחב דרום הים האדום. בנוסף דווח על איום ויירוט טיל שכוון לעבר מגדל מסחרי בריאד.",
     "axis": "סעודיה - תימן / ים סוף",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-31T10:18:59+00:00",
     "last_update_at": "2026-12-31T21:58:05+00:00",
     "what_is_not_verified": "האם הטיל שיורט בריאד הוא טיל שיוט או טיל בליסטי כפי שנטען בדיווחים מקבילים, ומידת הדיוק של הפגיעות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-it-intercepted-houthi-cruise-missile-two-drones",
       "published_at": "2026-12-31T21:58:05+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158702",
       "published_at": "2026-12-31T21:01:55+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-threaten-riyadh-tower-saudi-downs-missile",
       "published_at": "2026-12-31T10:18:59+00:00"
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
     "id": "YEMEN-01010050-02",
     "title": "איתור ונטרול מוקשים ימיים בדרום הים האדום ובסמוך לחופי תימן",
     "summary": "הקואליציה בהובלת סעודיה הודיעה על איתור והסרה של עשרים ושישה מוקשים ימיים נסחפים בדרום הים האדום, והאשימה את החות'ים בהנחתם בנתיבי שיט בינלאומיים. במקביל דיווח חיל הים התימני על מציאת ארבעה מוקשים ימיים שנסחפו לחוף באי ליד נמל מידי.",
     "axis": "הים האדום ומצר באב אל-מנדב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T15:04:30+00:00",
     "last_update_at": "2026-12-31T15:53:21+00:00",
     "what_is_not_verified": "האם ארבעת המוקשים שאותרו ליד מידי נכללים במניין עשרים ושישה המוקשים של הקואליציה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-accuses-houthis-deploying-mines-red-sea",
       "published_at": "2026-12-31T15:53:21+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136233",
       "published_at": "2026-12-31T15:40:22+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/yemens-houthis-mining-red-sea-saudi-led-coalition-says",
       "published_at": "2026-12-31T15:04:30+00:00"
      }
     ],
     "places": [
      {
       "name": "מידי, תימן",
       "lat": 16.172,
       "lon": 42.8786
      }
     ]
    },
    {
     "id": "YEMEN-01010050-03",
     "title": "הסלמת הלחימה, ירי צלפים והפגזות במחוז ובעיר תעז",
     "summary": "לחימה כבדה נמשכת במחוז תעז הנתון במצור חות'י, כולל ירי צלפים לאחר השתלטות החות'ים על פסגת הר אל-ערוס, הפגזות ארטילריות על כפרים ובתי אזרחים בנפת משרעה וחדנאן, ופגיעה באמבולנס ובאזרחים שהביאה לנפגעים רבים.",
     "axis": "פנים תימן - תעז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T08:52:15+00:00",
     "last_update_at": "2026-12-31T20:14:10+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק בהפגזות בתעז עקב נתונים שונים בדיווחים השונים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158701",
       "published_at": "2026-12-31T20:14:10+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/yemen-taiz-residents-tormented-fear-snipers",
       "published_at": "2026-12-31T17:30:24+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158687",
       "published_at": "2026-12-31T15:45:17+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158681",
       "published_at": "2026-12-31T15:23:43+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/irans-araghchi-warns-any-us-attack-threatens-entire-region",
       "published_at": "2026-12-31T08:52:15+00:00"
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
     "id": "YEMEN-01010050-04",
     "title": "ממשלת תימן חידשה את הצעת החנינה לפעילי חות'ים שיערקו",
     "summary": "כוחות צבא ממשלת תימן חידשו את קריאתם ללוחמים בשורות החות'ים לנצל צו נשיאותי בדבר חנינה כללית ולערוק, על רקע הקרבות המתמשכים במחוז תעז.",
     "axis": "פנים תימן - המאבק השלטוני",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-31T21:08:37+00:00",
     "last_update_at": "2026-12-31T23:58:09+00:00",
     "what_is_not_verified": "מידת ההיענות בפועל לקריאת החנינה בקרב לוחמי החות'ים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemeni-government-forces-renew-amnesty-offer-houthi-defectors",
       "published_at": "2026-12-31T23:58:09+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158703",
       "published_at": "2026-12-31T21:08:37+00:00"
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
     "id": "YEMEN-01010050-05",
     "title": "דרישת מזכ\"ל האו\"ם לשחרור עובדי סיוע ואו\"ם המוחזקים בידי החות'ים",
     "summary": "מזכ\"ל האו\"ם דרש את שחרורם המיידי של אנשי צוות האו\"ם ועובדים הומניטריים המוחזקים במעצר על ידי המיליציה החות'ית.",
     "axis": "הזירה הבינלאומית מול החות'ים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T21:57:37+00:00",
     "last_update_at": "2026-12-31T21:57:37+00:00",
     "what_is_not_verified": "מספר העובדים המוחזקים, מיקומם המדויק ומצבם הבריאותי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.sabanew.net/viewstory/158704",
       "published_at": "2026-12-31T21:57:37+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "סוג הטיל ששוגר לעבר מגדל אל-מג'דול בריאד (טיל בליסטי לעומת טיל שיוט).",
    "מספר הנפגעים הכולל בהפגזות בתעז (דיווח על חמישה נפגעים לעומת דיווח על הרוג ומעל חמישים פצועים).",
    "האם ארבעת המוקשים שנמצאו באי ליד נמל מידי נכללים בתוך עשרים ושישה המוקשים שנטרלה הקואליציה."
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
     "value": 3.378,
     "unit": "ILS",
     "change_pct": 1.66,
     "source_id": "src_ecb",
     "as_of": "2026-12-31T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים",
     "declared": [
      "הטלת מצור ימי על סעודיה ומניעת פריקה וטעינה בנמליה",
      "הפעלת לחץ ממוקד על סמלים כלכליים ותשתיות בסעודיה כדוגמת מגדלי מסחר בריאד",
      "סולידריות עם הפלסטינים ברצועת עזה"
     ],
     "inferred": [
      "שבירת הקיפאון הצבאי בתימן והכרעת המערכה על העיר תעז",
      "שיבוש חופש השיט הבינלאומי כדי להעלות את מחיר ההתערבות הזרה נגדם"
     ],
     "forecast": [
      "המשך ניסיונות פגיעה ביעדים אזרחיים וכלכליים בעומק סעודיה",
      "החרפת האיום על ספינות סוחר בים האדום באמצעות מיקוש וסירות נפץ"
     ]
    },
    {
     "actor": "הקואליציה בהובלת סעודיה וממשלת תימן",
     "declared": [
      "הגנה על ביטחון השייט, נתיבי המסחר העולמיים ושרשראות האספקה",
      "מתן חנינה כללית ללוחמים שיתנתקו משורות החות'ים"
     ],
     "inferred": [
      "בלימת התקדמות החות'ים בתעז ומניעת נפילת מוקדים אסטרטגיים לידיהם",
      "הרתעת החות'ים מתקיפות עומק בשטח סעודיה וערעור הלכידות הפנימית של כוחותיהם"
     ],
     "forecast": [
      "הגברת פעילות חיל הים לטיהור מוקשים ימיים בדרום הים האדום",
      "המשך יירוטים והתקפות אוויריות נגד מטרות חות'יות בתגובה לשיגורים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/yemen-taiz-residents-tormented-fear-snipers",
     "accessed_at": "2027-01-01T00:50:25+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemeni-government-forces-renew-amnesty-offer-houthi-defectors",
     "accessed_at": "2027-01-01T00:50:25+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/irans-araghchi-warns-any-us-attack-threatens-entire-region",
     "accessed_at": "2027-01-01T00:50:25+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/158704",
     "accessed_at": "2027-01-01T00:50:25+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/136233",
     "accessed_at": "2027-01-01T00:50:25+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-31T07:13:50+00:00",
  "changes": {
   "YEMEN-01010050-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "יירוט טיל בליסטי ואיומים על מגדל מסחרי בריאד",
    "score": 0.817
   },
   "YEMEN-01010050-02": {
    "kind": "new"
   },
   "YEMEN-01010050-03": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "פגיעת טיל בליסטי בשכונת מגורים בתעז והסלמת הקרבות במחוז",
    "score": 1.0
   },
   "YEMEN-01010050-04": {
    "kind": "new"
   },
   "YEMEN-01010050-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "קריאת מזכ\"ל האו\"ם לשחרור אנשי צוות הארגון המוחזקים בתימן",
    "score": 0.65
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2027-01-01T0040__iran-202701010040.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2027-01-01T00:40:46+00:00",
   "window": {
    "from": "2026-12-31T00:40:46+00:00",
    "to": "2027-01-01T00:40:46+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202701010040"
   },
   "summary": "המתיחות הביטחונית בין ארצות הברית וישראל לבין איראן מחריפה על רקע דיונים בוושינגטון על חידוש תקיפות צבאיות, תנועות של כלי טיס צבאיים ודיווחים על פיצוצים ופגיעות במכליות נפט במפרץ. טהרן משמיעה אזהרות חריפות מפני מלחמה כוללת ומקדמת במקביל מהלכים דיפלומטיים אזוריים, בעוד בישראל נערכים למגוון תרחישי עימות.",
   "fronts": [
    {
     "name": "המפרץ הפרסי ומצר הורמוז",
     "status": "הסלמה הכוללת פיצוצים במכליות נפט ודיווחים על פגיעות בכלי שיט"
    },
    {
     "name": "החזית האווירית והגרעינית באיראן",
     "status": "דריכות גבוהה לקראת אפשרות של תקיפות אמריקאיות וישראליות נגד יעדים צבאיים ואתרי גרעין"
    },
    {
     "name": "הזירה הצבאית בישראל",
     "status": "היערכות להצטרפות לתקיפה או לבלימת מתקפת מנע איראנית"
    }
   ],
   "events": [
    {
     "id": "IRAN-01010040-01",
     "title": "דיווחים על פיצוצים בדרום איראן והכחשות הדדיות",
     "summary": "נשמעו דיווחים על פיצוצים בבנדר עבאס, באי קשם ובבושהר בסמוך לבסיס חיל אוויר ולשדה תעופה. איראן וארצות הברית הכחישו כי בוצעו תקיפות באזור.",
     "axis": "ישראל-ארה\"ב-איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T23:25:59+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-31T23:25:59+00:00",
     "last_update_at": "2027-01-01T00:34:07+00:00",
     "what_is_not_verified": "קיומן של תקיפות בפועל והגורם המדויק לפיצוצים אינם מאומתים עקב הכחשות רשמיות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50911",
       "published_at": "2027-01-01T00:34:07+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1404527",
       "published_at": "2027-01-01T00:17:25+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22188416",
       "published_at": "2027-01-01T00:00:03+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1404524",
       "published_at": "2026-12-31T23:55:28+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1404523",
       "published_at": "2026-12-31T23:25:59+00:00"
      }
     ],
     "places": [
      {
       "name": "בנדר עבאס, איראן",
       "lat": 27.1842,
       "lon": 56.2893
      },
      {
       "name": "האי קשם, איראן",
       "lat": 26.7687,
       "lon": 55.8477
      },
      {
       "name": "בושהר, איראן",
       "lat": 28.9311,
       "lon": 50.8458
      }
     ]
    },
    {
     "id": "IRAN-01010040-02",
     "title": "פגיעות במכליות נפט במצר הורמוז ומול חופי עומאן",
     "summary": "סוכנות הידיעות האיראנית דיווחה על שש מכליות נפט שעלו באש במצר הורמוז עקב פיצוצים ופגיעת מוקשים ימיים, במקביל לדיווח על מכלית שנפגעה מטיל מול חופי עומאן.",
     "axis": "ישראל-ארה\"ב-איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T20:27:15+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-31T20:27:15+00:00",
     "last_update_at": "2027-01-01T00:00:03+00:00",
     "what_is_not_verified": "זהות הטיל שפגע במכלית מול עומאן ופרטי המכליות במצר הורמוז מבוססים על דיווחי צדדים בלבד",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "fh_88bda717bd9f3ee3",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22188416",
       "published_at": "2027-01-01T00:00:03+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_88bda717bd9f3ee3",
       "url": "https://en.irna.ir/news/86364921/Six-more-violating-tankers-suffer-explosions-catch-fire-in-Strait",
       "published_at": "2026-12-31T20:27:15+00:00"
      }
     ],
     "places": [
      {
       "name": "מצר הורמוז",
       "lat": 26.4494,
       "lon": 56.2028
      }
     ]
    },
    {
     "id": "IRAN-01010040-03",
     "title": "העברת מטוסי תדלוק אמריקאיים",
     "summary": "מטוסי תדלוק של חיל האוויר האמריקאי נחתו בישראל לאחר שעזבו את בסיס חיל האוויר אל-עודייד בקטר.",
     "axis": "ישראל-ארה\"ב-איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T19:19:39+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-31T19:19:39+00:00",
     "last_update_at": "2027-01-01T00:17:25+00:00",
     "what_is_not_verified": "היעד המדויק של כלל המטוסים וכוונת המהלך המבצעי אינם מאומתים באופן עצמאי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1404527",
       "published_at": "2027-01-01T00:17:25+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136244",
       "published_at": "2026-12-31T19:19:39+00:00"
      }
     ],
     "places": [
      {
       "name": "בסיס אל-עודייד, קטר",
       "lat": 25.1173,
       "lon": 51.3222
      }
     ]
    },
    {
     "id": "IRAN-01010040-04",
     "title": "אזהרות איראניות מפני תקיפה ומוכנות למלחמה",
     "summary": "בכירים באיראן, בהם שר החוץ ודובר הצבא, הצהירו כי איראן ערוכה למלחמה ותגיב באופן מידי, נרחב ובלתי מוגבל על כל תוקפנות מצד ארצות הברית או ישראל.",
     "axis": "ישראל-ארה\"ב-איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T11:43:09+00:00",
     "last_update_at": "2027-01-01T00:16:17+00:00",
     "what_is_not_verified": "היקף המוכנות הצבאית בפועל של הכוחות האיראניים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_c8c926017b24099f",
       "url": "https://www.aljazeera.com/news/2027/1/1/iranian-foreign-minister-says-tehran-ready-for-war-as-us-mulls-next-steps?traffic_source=rss",
       "published_at": "2027-01-01T00:16:17+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_c8c926017b24099f",
       "url": "https://www.aljazeera.com/news/liveblog/2027/1/1/iran-war-live-tehran-warns-of-immediate-response-as-trump-mulls-strikes?traffic_source=rss",
       "published_at": "2027-01-01T00:00:00+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_c8c926017b24099f",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-warns-immediate-and-unlimited-response-any-aggression",
       "published_at": "2026-12-31T20:38:01+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_bb1561e005dd90b0",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-warns-it-locked-and-loaded-us-weighs-renewed-attacks",
       "published_at": "2026-12-31T20:13:06+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_ada1859a33b437ac",
       "url": "https://en.irna.ir/news/86364853/Army-spokesperson-Iran-will-not-tolerate-a-limited-war-any",
       "published_at": "2026-12-31T18:11:20+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "fh_c8c926017b24099f",
       "url": "https://www.walla.co.il/news/military/383968855",
       "published_at": "2026-12-31T12:13:09+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_c8c926017b24099f",
       "url": "https://www.theguardian.com/world/2026/dec/31/trump-us-mulling-new-iran-strikes-reports",
       "published_at": "2026-12-31T11:43:09+00:00"
      }
     ],
     "places": [
      {
       "name": "טהרן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    },
    {
     "id": "IRAN-01010040-05",
     "title": "דיונים בארצות הברית על תקיפה באיראן",
     "summary": "פורסמו דיווחים לפיהם נשיא ארה\"ב טראמפ קיים פגישות ביטחוניות לבחינת תקיפות צבאיות מחודשות נגד יעדים באיראן, כולל מתקני גרעין, לצד מגעים עם משלחת ישראלית.",
     "axis": "ישראל-ארה\"ב-איראן",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T10:45:47+00:00",
     "last_update_at": "2026-12-31T20:13:06+00:00",
     "what_is_not_verified": "ההחלטה הסופית של הממשל האמריקני לגבי פתיחה במבצע צבאי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-warns-it-locked-and-loaded-us-weighs-renewed-attacks",
       "published_at": "2026-12-31T20:13:06+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/business/2026/dec/31/oil-price-donald-trump-weighing-up-fresh-strikes-iran",
       "published_at": "2026-12-31T17:05:15+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/c6zjjnpp0nmko?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-31T12:33:17+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/trump-mulling-new-attacks-iran-axios-and-nyt",
       "published_at": "2026-12-31T11:30:23+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/trumps-hands-israel-alert-poised-join-us-strikes-iran",
       "published_at": "2026-12-31T10:45:47+00:00"
      }
     ],
     "places": [
      {
       "name": "מאר-א-לאגו, פלורידה, ארצות הברית",
       "lat": 26.677,
       "lon": -80.0379
      }
     ]
    },
    {
     "id": "IRAN-01010040-06",
     "title": "ניסוי מוצלח במערכת כיפת ברזל",
     "summary": "משרד הביטחון וחברת רפאל השלימו ניסוי במערכת כיפת ברזל שדימה התמודדות עם רקטות, כלי טיס בלתי מאוישים וטילי שיוט על בסיס לקחי מלחמה.",
     "axis": "ישראל-ארה\"ב-איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-31T08:58:24+00:00",
     "last_update_at": "2026-12-31T08:58:24+00:00",
     "what_is_not_verified": "מיקום הניסוי המדויק אינו מצוין בדיווח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383968788",
       "published_at": "2026-12-31T08:58:24+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-01010040-07",
     "title": "איראן יוזמת כינוס אזורי בטהרן",
     "summary": "דובר משרד החוץ של איראן הודיע על כוונה לארח פסגה אזורית בטהרן בהשתתפות שרי חוץ ממדינות האזור כגון מצרים וסעודיה.",
     "axis": "ישראל-ארה\"ב-איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-31T23:29:15+00:00",
     "last_update_at": "2026-12-31T23:29:15+00:00",
     "what_is_not_verified": "השתתפותם בפועל של כלל שרי החוץ המוזכרים בעיתון הכוויתי",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-host-regional-summit-egypt-saudi-arabia-among-expected-attendees",
       "published_at": "2026-12-31T23:29:15+00:00"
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
    "דיווחים על תקיפות מהאוויר בדרום איראן הוכחשו בידי וושינגטון וטהרן",
    "מקור הפיצוצים שנשמעו בבנדר עבאס, קשם ובושהר נותר ללא הסבר מאומת",
    "זהות הגורם ששיגר טיל לעבר מכלית הנפט מול חופי עומאן",
    "טענות בדבר כוונת כוחות מיוחדים לפעול קרקעית באזור הר המכוש",
    "פרטי המידע המודיעיני הישראלי בנוגע להעברת כטב\"מים איראניים לקובה"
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
     "value": 3.378,
     "unit": "ILS",
     "change_pct": 1.66,
     "source_id": "src_ecb",
     "as_of": "2026-12-31T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "הגנה תקיפה על המולדת ואחדות לאומית מול האויב",
      "מתן תגובה מידית, כואבת ובלתי מוגבלת לכל פעולה צבאית",
      "קיום פסגה דיפלומטית אזורית בטהרן לקידום יוזמות מדיניות"
     ],
     "inferred": [
      "הרתעת ארצות הברית מחידוש הלחימה באמצעות איום בפגיעה בנתיבי הנפט ובבסיסים אזוריים",
      "מזעור פגיעות מערכי ההגנה האווירית והמתקנים התת-קרקעיים"
     ],
     "forecast": [
      "המשך אכיפה נוקשה ויירוט של תנועת כלי שיט במצר הורמוז",
      "הפעלת לחץ מדיני על מדינות שכנות כדי למנוע שימוש במרחבן לתקיפה"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "הכחשה רשמית של ביצוע תקיפות בדרום איראן",
      "מניעת השגת יכולות נשק בלתי קונבנציונלי על ידי איראן"
     ],
     "inferred": [
      "הפעלת לחץ צבאי ופסיכולוגי כדי לאלץ את טהרן לחזור לשולחן המשא ומתן",
      "היערכות לפגיעה בתשתיות הגרעין והטילים אם ייחצו קווים אדומים"
     ],
     "forecast": [
      "שימור פריסה רחבה של נושאות מטוסים ומטוסי תדלוק במרחב",
      "המשך שקילת מועד הפעולה בהתאם לשיקולים פוליטיים וביטחוניים"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "השלמת ניסויים לשיפור מערכות ההגנה האווירית מפני מגוון איומים"
     ],
     "inferred": [
      "היערכות להשתלבות בפעולה אמריקאית או לפעולה עצמאית נגד אתרי גרעין",
      "שמירה על מוכנות גבוהה לספיגת תגובה או לסיכול מתקפת מנע איראנית"
     ],
     "forecast": [
      "המשך תיאום מודיעיני ומבצעי הדוק עם הממשל האמריקאי",
      "הגברת הכוננות של מערכי ההגנה האווירית ברחבי המדינה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2027/1/1/iran-war-live-tehran-warns-of-immediate-response-as-trump-mulls-strikes?traffic_source=rss",
     "accessed_at": "2027-01-01T00:40:46+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/trumps-hands-israel-alert-poised-join-us-strikes-iran",
     "accessed_at": "2027-01-01T00:40:46+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/c6zjjnpp0nmko?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2027-01-01T00:40:46+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/business/2026/dec/31/oil-price-donald-trump-weighing-up-fresh-strikes-iran",
     "accessed_at": "2027-01-01T00:40:46+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86364853/Army-spokesperson-Iran-will-not-tolerate-a-limited-war-any",
     "accessed_at": "2027-01-01T00:40:46+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22188416",
     "accessed_at": "2027-01-01T00:40:46+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1404527",
     "accessed_at": "2027-01-01T00:40:46+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iran-host-regional-summit-egypt-saudi-arabia-among-expected-attendees",
     "accessed_at": "2027-01-01T00:40:46+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/136244",
     "accessed_at": "2027-01-01T00:40:46+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50911",
     "accessed_at": "2027-01-01T00:40:46+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383968788",
     "accessed_at": "2027-01-01T00:40:46+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-31T07:11:35+00:00",
  "changes": {
   "IRAN-01010040-01": {
    "kind": "new"
   },
   "IRAN-01010040-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פגיעות מוקשים במכליות נפט באזור מצר הורמוז",
    "score": 0.65
   },
   "IRAN-01010040-03": {
    "kind": "new"
   },
   "IRAN-01010040-04": {
    "kind": "new"
   },
   "IRAN-01010040-05": {
    "kind": "possible",
    "prev": "התייעצות בממשל האמריקני לגבי תקיפות צבאיות נוספות נגד מטרות באיראן",
    "score": 0.633
   },
   "IRAN-01010040-06": {
    "kind": "new"
   },
   "IRAN-01010040-07": {
    "kind": "new"
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2027-01-01T0045__ukraine-202701010045.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2027-01-01T00:45:44+00:00",
   "window": {
    "from": "2026-12-31T00:45:44+00:00",
    "to": "2027-01-01T00:45:44+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202701010045"
   },
   "summary": "המלחמה בין רוסיה לאוקראינה נמשכת תוך יישום חלקי של הפוגת אש בת 48 שעות לרגל השנה החדשה, שסוכמה בתיווך אמריקני. לצד ביצוע עסקת חילופי שבויים גדולה של 350 איש מכל צד, הצדדים מדווחים על הפרות הדדיות ועימותים מתמשכים לאורך קווי המגע. בעורף, תקיפות רוסיות על תשתיות חשמל הובילו לשיבושים נרחבים באספקת האנרגיה ברחבי אוקראינה, במקביל לתקיפה קטלנית שיוחסה לאוקראינה בעיר לבגוב שבמחוז קורסק.",
   "fronts": [
    {
     "name": "ציר פוקרובסק",
     "status": "לחימה עצימה ועימותים ישירים בין כוחות קרקעיים למרות הפסקת האש"
    },
    {
     "name": "מחוז דניפרופטרובסק",
     "status": "אוקראינה טוענת להדיפת כוחות רוסיים במסגרת פעולות התקפיות"
    },
    {
     "name": "מחוז קורסק",
     "status": "פגיעות אוויריות ואבדות בקרב אזרחים ביישוב לבגוב"
    },
    {
     "name": "עורף אוקראינה (קייב, זפורוז'יה, חרקוב)",
     "status": "מתקפות טילים וכלי טיס בלתי מאוישים על תשתיות חשמל וערים"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-01010045-01",
     "title": "הפסקת אש בת יומיים לשנה החדשה נכנסה לתוקף לצד חילופי האשמות על הפרות",
     "summary": "הפוגה של 48 שעות לרגל השנה החדשה החלה בין רוסיה לאוקראינה, תחת ניטור של פיקוד אירופה של צבא ארצות הברית. שני הצדדים דיווחו על הפרות, כאשר אוקראינה טענה לאלפי תקיפות והפגזות מצד רוסיה שגרמו לנפגעים, ורוסיה טענה מנגד להפרות אוקראיניות.",
     "axis": "כללי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T23:01:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T01:08:01+00:00",
     "last_update_at": "2026-12-31T22:45:18+00:00",
     "what_is_not_verified": "היקף ההפרות המדויק ומידת השמירה של הצדדים על הפסקת האש שנויים במחלוקת בין הצדדים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/31/ukraine-new-year-power-outages-threat-attacks-ceasefire-ends",
       "published_at": "2026-12-31T22:45:18+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50908",
       "published_at": "2026-12-31T21:30:06+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4200821-war-update-96-combat-clashes-recorded-despite-ceasefire-most-on-pokrovsk-axis-general-staff.html",
       "published_at": "2026-12-31T20:45:25+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/ckz66dxqwvqyo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-31T20:15:31+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/31/8070293/",
       "published_at": "2026-12-31T18:37:00+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/feature/2026/12/31/moscow-and-kyiv-begin-new-year-s-truce-a-day-after-ukrainian-strike-kills-23-in-russian-city",
       "published_at": "2026-12-31T16:34:09+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/31/ukraine-war-briefing-new-year-truce-begins-russia",
       "published_at": "2026-12-31T01:08:01+00:00"
      }
     ],
     "places": [
      {
       "name": "חרקוב, אוקראינה",
       "lat": 49.9923,
       "lon": 36.231
      }
     ]
    },
    {
     "id": "UKRAINE-01010045-02",
     "title": "עסקת חילופי שבויים גדולה בין רוסיה לאוקראינה",
     "summary": "רוסיה ואוקראינה ביצעו עסקת חילופי שבויים שבה שוחררו מאות אנשי צבא משני הצדדים, כאשר משרד ההגנה הרוסי אישר חילוף של 350 חיילים מכל צד.",
     "axis": "כללי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-31T01:08:01+00:00",
     "last_update_at": "2026-12-31T23:29:00+00:00",
     "what_is_not_verified": "המספר הכולל של השבויים שהוחלפו לאורך כל המבצע לפי הצהרות שונות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-society/4200532-presumed-missing-for-nearly-two-years-ukrainian-soldier-returns-from-russian-captivity.html",
       "published_at": "2026-12-31T23:29:00+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/r1xbm9xgqx",
       "published_at": "2026-12-31T20:56:46+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-society/4200806-ukraine-conducts-largest-pow-swap-in-its-history-budanov.html",
       "published_at": "2026-12-31T18:58:49+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/defense/2243961",
       "published_at": "2026-12-31T15:58:42+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/31/ukraine-war-briefing-new-year-truce-begins-russia",
       "published_at": "2026-12-31T01:08:01+00:00"
      }
     ],
     "places": [
      {
       "name": "מחוז מוסקבה, רוסיה",
       "lat": 55.8858,
       "lon": 37.4562
      }
     ]
    },
    {
     "id": "UKRAINE-01010045-03",
     "title": "פגיעה קטלנית בעיר לבגוב במחוז קורסק שברוסיה",
     "summary": "מתקפה אוקראינית על העיר לבגוב במחוז קורסק גרמה להרג של עשרות בני אדם ולפציעת עשרות נוספים ערב הפסקת האש.",
     "axis": "מחוז קורסק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-31T11:01:14+00:00",
     "last_update_at": "2026-12-31T16:34:09+00:00",
     "what_is_not_verified": "מספר ההרוגים המדויק (דיווחים נעים בין 21 ל-23 הרוגים)",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/feature/2026/12/31/moscow-and-kyiv-begin-new-year-s-truce-a-day-after-ukrainian-strike-kills-23-in-russian-city",
       "published_at": "2026-12-31T16:34:09+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/emergencies/2243899",
       "published_at": "2026-12-31T11:01:14+00:00"
      }
     ],
     "places": [
      {
       "name": "לבגוב, רוסיה",
       "lat": 51.6907,
       "lon": 35.284
      }
     ]
    },
    {
     "id": "UKRAINE-01010045-04",
     "title": "מתקפות רוסיות על תשתיות אנרגיה באוקראינה ערב כניסת ההפוגה",
     "summary": "צבא רוסיה שיגר מטחי טילים וכטב\"מים לעבר מתקני אנרגיה בערים שונות באוקראינה, מה שהוביל להפסקות חשמל נרחבות בבירה ובמחוזות נוספים.",
     "axis": "עורף אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T23:18:16+00:00",
     "last_update_at": "2026-12-31T22:45:18+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/31/ukraine-new-year-power-outages-threat-attacks-ceasefire-ends",
       "published_at": "2026-12-31T22:45:18+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/31/8070293/",
       "published_at": "2026-12-31T18:37:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukrainians-endure-mass-power-outages-on-new-years-eve-after-russia-pounds-energy-infrastructure-ahead-of-ceasefire/",
       "published_at": "2026-12-31T14:46:52+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/31/ukraine-war-briefing-new-year-truce-begins-russia",
       "published_at": "2026-12-31T01:08:01+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/30/ukraine-hit-by-huge-missile-and-drone-attack-on-eve-of-new-year-ceasefire",
       "published_at": "2026-12-30T23:18:16+00:00"
      }
     ],
     "places": [
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      },
      {
       "name": "זפורוז'יה, אוקראינה",
       "lat": 47.8508,
       "lon": 35.1183
      }
     ]
    },
    {
     "id": "UKRAINE-01010045-05",
     "title": "הנשיא זלנסקי פיטר את ולרי זלוז'ני מתפקיד השגריר בבריטניה",
     "summary": "צו נשיאותי באוקראינה הורה על שחרורו של ולרי זלוז'ני מתפקידו כשגריר המדינה בבריטניה וכנציג בארגון הימאות הבינלאומי, בעקבות מכתב התפטרות שהגיש קודם לכן.",
     "axis": "מדיני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-31T17:13:00+00:00",
     "last_update_at": "2026-12-31T22:09:09+00:00",
     "what_is_not_verified": "המניעים להגשת ההתפטרות שנויים במחלוקת בין לשכת הנשיא ליועצת התקשורת של זלוז'ני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/zelensky-formally-dismisses-zaluzhnyi-from-uk-ambassador-post/",
       "published_at": "2026-12-31T22:09:09+00:00"
      },
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2243971",
       "published_at": "2026-12-31T17:40:52+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/31/8070283/",
       "published_at": "2026-12-31T17:13:00+00:00"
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
     "id": "UKRAINE-01010045-06",
     "title": "הנשיא זלנסקי פיטר את ראש לשכת החקירות הממלכתית",
     "summary": "נשיא אוקראינה פיטר את מנהל לשכת החקירות הממלכתית, אולכסיי סוחצ'וב, עם סיום כהונתו בת חמש השנים.",
     "axis": "פנים אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-31T18:32:58+00:00",
     "last_update_at": "2026-12-31T18:40:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-society/4200800-zelensky-dismisses-sbi-director-sukachov.html",
       "published_at": "2026-12-31T18:40:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/zelensky-dismisses-head-of-state-investigation-bureau/",
       "published_at": "2026-12-31T18:32:58+00:00"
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
     "id": "UKRAINE-01010045-07",
     "title": "חילופי דברים סביב תנאי ביטחון עתידיים וגבולות נאט\"ו",
     "summary": "שר החוץ האוקראיני הציג ארבעה עקרונות לערבויות ביטחון למדינתו, בעוד שרי החוץ של פולין ואוקראינה דחו את דרישת רוסיה להחזרת נאט\"ו לגבולות 1997 והציעו שרוסיה תיסוג משטחים כבושים או תחזיר את הנשק הגרעיני.",
     "axis": "מדיני ומשא ומתן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-31T17:05:00+00:00",
     "last_update_at": "2026-12-31T18:27:00+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/31/8070289/",
       "published_at": "2026-12-31T18:27:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/31/8070281/",
       "published_at": "2026-12-31T17:05:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-01010045-08",
     "title": "שבדיה הודיעה על המשך תמיכה ביטחונית באוקראינה כולל מטוסי קרב",
     "summary": "בשיחה בין ראש ממשלת שבדיה לנשיא אוקראינה, גינה הבכיר השבדי את המתקפות הרוסיות, והנשיא האוקראיני ציין כי מטוסי קרב מסוג גריפן ישולבו בהגנה על המדינה.",
     "axis": "סיוע צבאי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-31T18:10:00+00:00",
     "last_update_at": "2026-12-31T18:10:00+00:00",
     "what_is_not_verified": "מועד מסירת המטוסים וכמותם אינם מצוינים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/31/8070287/",
       "published_at": "2026-12-31T18:10:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-01010045-09",
     "title": "קרבות עזים בגזרת פוקרובסק למרות ההכרזה על הפוגה",
     "summary": "המטה הכללי של צבא אוקראינה דיווח על עשרות עימותים קרביים מול כוחות רוסים לאורך החזית, כאשר הלחימה העיקרית התמקדה בציר פוקרובסק.",
     "axis": "ציר פוקרובסק",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T20:45:25+00:00",
     "last_update_at": "2026-12-31T20:45:25+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4200821-war-update-96-combat-clashes-recorded-despite-ceasefire-most-on-pokrovsk-axis-general-staff.html",
       "published_at": "2026-12-31T20:45:25+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "המספר המדויק של הנפגעים בתקיפה בלבגוב (21 או 23 הרוגים)",
    "היקף ההפרות המדויק של הפסקת האש שדווח על ידי אוקראינה (כ-3,940 מקרים)",
    "דיווח על השתתפות כוחות מודיעין אוקראיניים בלחימה בסודאן לצד המורדים",
    "טענות הצדדים בנוגע לשיעור ההקפדה על נצירת האש בחזיתות"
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
     "value": 1.0585,
     "unit": "USD",
     "change_pct": -0.11,
     "source_id": "src_ecb",
     "as_of": "2026-12-31T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "עמידה ביעדי 'המבצע הצבאי המיוחד' והגנה על המולדת כפי שהצהיר פוטין",
      "דרישה לאי-התרחבות נאט\"ו וחזרת הברית לגבולות 1997 לפי שר החוץ לברוב",
      "הקפדה על הפסקת האש הזמנית עם נכונות להגיב על הפרות"
     ],
     "inferred": [
      "שחיקת כושר העמידה של העורף האוקראיני באמצעות פגיעה במערך החשמל והאנרגיה",
      "המשך לחץ צבאי לכיבוש שטחים נוספים במזרח אוקראינה"
     ],
     "forecast": [
      "חידוש מתקפות טילים וכטב\"מים בהיקף נרחב עם תום 48 שעות ההפוגה",
      "המשך מאמצי התקדמות קרקעיים בציר פוקרובסק ובחזית המזרחית"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "השגת ערבויות ביטחון מחייבות מארצות הברית, הצבת כוחות אירופיים והצטרפות לאיחוד האירופי",
      "נסיגת רוסיה מכל השטחים הכבושים באוקראינה ובגיאורגיה",
      "החזרת כלל השבויים מהשבי הרוסי"
     ],
     "inferred": [
      "חיזוק מערך ההגנה האווירית ושימור התשתיות הלאומיות מפני קריסה בחורף",
      "שימור הלגיטימציה הבינלאומית והמשך קבלת אספקת נשק מערבי מתקדם כדוגמת מטוסי קרב"
     ],
     "forecast": [
      "קליטה והפעלה של אמצעי לחימה מערביים חדשים בשמי המדינה לחיזוק ההגנה",
      "המשך גיוס תמיכה דיפלומטית לכפיית ערבויות ביטחון עתידיות במו\"מ"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/ckz66dxqwvqyo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2027-01-01T00:45:44+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/30/ukraine-hit-by-huge-missile-and-drone-attack-on-eve-of-new-year-ceasefire",
     "accessed_at": "2027-01-01T00:45:44+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/zelensky-dismisses-head-of-state-investigation-bureau/",
     "accessed_at": "2027-01-01T00:45:44+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/feature/2026/12/31/moscow-and-kyiv-begin-new-year-s-truce-a-day-after-ukrainian-strike-kills-23-in-russian-city",
     "accessed_at": "2027-01-01T00:45:44+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/31/8070287/",
     "accessed_at": "2027-01-01T00:45:44+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/world/2243971",
     "accessed_at": "2027-01-01T00:45:44+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50908",
     "accessed_at": "2027-01-01T00:45:44+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4200821-war-update-96-combat-clashes-recorded-despite-ceasefire-most-on-pokrovsk-axis-general-staff.html",
     "accessed_at": "2027-01-01T00:45:44+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/r1xbm9xgqx",
     "accessed_at": "2027-01-01T00:45:44+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-31T07:12:47+00:00",
  "changes": {
   "UKRAINE-01010045-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "כניסת הפסקת האש של השנה האזרחית החדשה לתוקף ופיקוח אמריקאי",
    "score": 1.0
   },
   "UKRAINE-01010045-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "ביצוע חילופי שבויי מלחמה בגבול בלארוס",
    "score": 1.0
   },
   "UKRAINE-01010045-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "תקיפה אוקראינית קטלנית בעיר לגוב במחוז קורסק",
    "score": 1.0
   },
   "UKRAINE-01010045-04": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מתקפת טילים וכטב\"מים רוסית נרחבת על ערי ותשתיות אוקראינה טרם הפסקת האש",
    "score": 1.0
   },
   "UKRAINE-01010045-05": {
    "kind": "new"
   },
   "UKRAINE-01010045-06": {
    "kind": "new"
   },
   "UKRAINE-01010045-07": {
    "kind": "new"
   },
   "UKRAINE-01010045-08": {
    "kind": "new"
   },
   "UKRAINE-01010045-09": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2027-01-01T0051__north-202701010051.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2027-01-01T00:51:33+00:00",
   "window": {
    "from": "2026-12-31T00:51:33+00:00",
    "to": "2027-01-01T00:51:33+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202701010051"
   },
   "summary": "הגזרה הצפונית מתאפיינת בערעור יציבות כפול בלבנון ובדרום סוריה מול פעילות צבאית ומדינית מוגברת של ישראל וארצות הברית. בתוך לבנון מחריף העימות הפנימי בין חזבאללה לצבא ולממשלה סביב דרישות לפירוק הארגון מנשקו, במקביל לתקיפות ישראליות ולפקיעת מנדט יוניפי\"ל בדרום המדינה. בסוריה מפעיל צה\"ל אמצעי לחץ ופשיטות באזורי דרעא וקוניטרה, בעוד הממשל בדמשק מקיים תיאום ביטחוני עם הקואליציה הבינלאומית ובוחן היתכנות למשא ומתן להסדרי גבול.",
   "fronts": [
    {
     "name": "דרום לבנון וגבול ישראל-לבנון",
     "status": "מתיחות צבאית גבוהה עקב תקיפות צה\"ל וסיום מנדט כוח יוניפי\"ל שמתחיל בנסיגה"
    },
    {
     "name": "פנים לבנון (ביירות והבקאע)",
     "status": "הסלמה אלימה בין תומכי חזבאללה למוסדות השלטון וצבא לבנון, כולל חסימות צירים ונפגעים"
    },
    {
     "name": "דרום סוריה (דרעא וקוניטרה)",
     "status": "פעילות קרקעית, מעצרים וארטילריה של כוחות צה\"ל באזורי החיץ ומול יישובים סוריים"
    },
    {
     "name": "הציר המדיני דמשק-וושינגטון-ירושלים",
     "status": "מגעים ותיאומים ביטחוניים מול הקואליציה לצד גישושים להסדר גבול ונסיגה תמורת ביטחון"
    }
   ],
   "events": [
    {
     "id": "NORTH-01010051-01",
     "title": "הפגנות חסימות כבישים והשלכת רימון לעבר חיילי צבא לבנון בביירות",
     "summary": "תומכי חזבאללה חסמו צירים מרכזיים ברחבי ביירות ובפרבריה במחאה על כוונות השלטונות לפרק את הארגון מנשקו והעברת תיק משאית חומרי נפץ למועצה המשפטית. במהלך ניסיונות לפתיחת צירים ברחוב בליס בשכונת אל-חמרא הושלך רימון יד לעבר כוחות צבא לבנון, וכתוצאה מכך נפצעו חיילים ונרשמו עימותים שכללו שימוש בזיקוקים והבערת צמיגים.",
     "axis": "לבנון - פנים וחיזבאללה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T12:19:34+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T12:19:34+00:00",
     "last_update_at": "2026-12-31T22:44:33+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק בקרב חיילי צבא לבנון שנוי במחלוקת: בחלק מהדיווחים נמסר על עשרה פצועים והרוג אחד, ובאחרים על לפחות שישה-עשר פצועים בהם שניים במצב אנוש.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_2ef04347ed72e43c",
       "url": "https://www.newarab.com/news/hezbollah-blocks-beirut-roads-grenade-injures-16-soldiers",
       "published_at": "2026-12-31T22:44:33+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "fh_2ef04347ed72e43c",
       "url": "https://www.aa.com.tr/en/middle-east/hezbollah-supporters-block-roads-in-beirut-s-southern-suburbs/4177549",
       "published_at": "2026-12-31T22:02:47+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_2ef04347ed72e43c",
       "url": "https://t.me/alexmehacarmel/50905",
       "published_at": "2026-12-31T19:39:12+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_2ef04347ed72e43c",
       "url": "https://t.me/abualiexpress/136245",
       "published_at": "2026-12-31T19:36:43+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_2ef04347ed72e43c",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/hezbollah-supporters-block-beirut-roads-fresh-disarmament-protest",
       "published_at": "2026-12-31T18:11:01+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_2ef04347ed72e43c",
       "url": "https://english.almanar.com.lb/article/170277/",
       "published_at": "2026-12-31T17:42:02+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_166fefa20cb49b54",
       "url": "https://english.almanar.com.lb/article/170197/",
       "published_at": "2026-12-31T12:19:34+00:00"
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
     "id": "NORTH-01010051-02",
     "title": "פשיטה צבאית ותקיפות של כוחות ישראליים במחוז דרעא בדרום-מערב סוריה",
     "summary": "כוחות צה\"ל ביצעו פשיטה וחיפושים בכפר עבדין שבמערב מחוז דרעא, תוך ירי מקלעים ממסוקים, שימוש ברחפנים וירי ארטילרי מטנקים לעבר ואדי א-רקאד בעקבות טענה לפתיחה באש על סיור ישראלי. אזרח אחד נפצע ושניים נוספו ונלקחו על ידי הכוחות. משרד החוץ של סוריה גינה את האירועים וטען לתקיפות גם בכפרים סיידא אל-ג'ולאן ומעריה.",
     "axis": "סוריה - ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-30T23:35:59+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-30T23:35:59+00:00",
     "last_update_at": "2026-12-31T16:16:00+00:00",
     "what_is_not_verified": "הטענה הישראלית שלפיה סיור צבאי ספג אש קודם לפשיטה לא אומתה על ידי מקור עצמאי.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/israeli-forces-injure-civilian-abduct-two-others-syria",
       "published_at": "2026-12-31T13:49:39+00:00"
      },
      {
       "source_id": "src_dailysabah",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.dailysabah.com/politics/diplomacy/turkiye-condemns-israeli-attacks-on-southern-syria-urges-pullout",
       "published_at": "2026-12-31T16:16:00+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50889",
       "published_at": "2026-12-30T23:35:59+00:00"
      }
     ],
     "places": [
      {
       "name": "דרעא, סוריה",
       "lat": 32.6228,
       "lon": 36.1068
      }
     ]
    },
    {
     "id": "NORTH-01010051-03",
     "title": "פקיעת מנדט כוח יוניפי\"ל בדרום לבנון ותחילת נסיגתו",
     "summary": "כוח האו\"ם הזמני בלבנון מסיים רשמית את משימתו שנמשכה ארבעים ושמונה שנים עם פקיעת המנדט שלו בסוף דצמבר 2026. הכוח, הכולל אלפי חיילים הפרוסים בעשרות מוצבים, יחל בתהליך נסיגה מדורג ומסודר שיימשך במהלך שנת 2027, על רקע חששות מריק ביטחוני באזור הגבול ומתיחות מתמשכת בין ישראל לחזבאללה.",
     "axis": "לבנון - ישראל / כוחות בינלאומיים",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T07:50:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T07:50:00+00:00",
     "last_update_at": "2026-12-31T15:20:25+00:00",
     "what_is_not_verified": "קיימים הבדלים בנתונים בין המקורות לגבי מצבת כוח האדם של יוניפי\"ל (כ-7,000 או למעלה מ-8,000 חיילים ואזרחים).",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50898",
       "published_at": "2026-12-31T15:20:25+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/guterres-praises-un-force-lebanon-its-mandate-ends",
       "published_at": "2026-12-31T11:30:23+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/136211",
       "published_at": "2026-12-31T09:42:39+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/tv-shows/focus/20261231-what-next-after-unifil-un-peacekeepers-begin-withdrawing-from-southern-lebanon",
       "published_at": "2026-12-31T08:55:37+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383968787",
       "published_at": "2026-12-31T08:36:07+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261231-guterres-hails-un-peacekeepers-in-lebanon-before-mandate-expires",
       "published_at": "2026-12-31T07:50:00+00:00"
      }
     ],
     "places": [
      {
       "name": "דרום לבנון, לבנון",
       "lat": 33.2481,
       "lon": 35.5119
      }
     ]
    },
    {
     "id": "NORTH-01010051-04",
     "title": "תקיפות אוויריות וסיכולים של ישראל בלבנון",
     "summary": "מטוסי קרב ישראליים תקפו יעדים בכפר תבנית שבדרום לבנון. במקביל, סיעת חזבאללה בפרלמנט הלבנוני פרסמה הודעה רשמית שבה מנתה שורת פעולות סיכול ותקיפה ישראליות, בהן חיסול המפקד הצבאי מוחמד עלי שרף בדירת מגורים בדוחת אל-חוס בפאתי ביירות, פגיעה באוטובוס נוסעים באזור אל-בדאווי שבצפון לבנון, ותקיפות ברכס א-שערא ובבקעת הלבנון.",
     "axis": "לבנון - ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T07:47:56+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T07:47:56+00:00",
     "last_update_at": "2026-12-31T16:19:02+00:00",
     "what_is_not_verified": "נסיבות הפגיעה באוטובוס הנוסעים בצפון לבנון; צבא לבנון הכחיש הימצאות אמצעי לחימה בתוכו בעוד ישראל תקפה אותו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_985397de2728457a",
       "url": "https://english.almanar.com.lb/article/170267/",
       "published_at": "2026-12-31T16:19:02+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_985397de2728457a",
       "url": "https://english.almanar.com.lb/article/170242/",
       "published_at": "2026-12-31T15:09:06+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_985397de2728457a",
       "url": "https://t.me/abualiexpress/136202",
       "published_at": "2026-12-31T07:47:56+00:00"
      }
     ],
     "places": [
      {
       "name": "כפר תבנית, לבנון",
       "lat": 33.3519,
       "lon": 35.5186
      },
      {
       "name": "אל-בדאווי, לבנון",
       "lat": 34.4459,
       "lon": 35.8673
      }
     ]
    },
    {
     "id": "NORTH-01010051-05",
     "title": "מגעים מדיניים וביטחוניים בסוריה מול ארה\"ב וישראל",
     "summary": "משלחת צבא סוריה בראשות תת-אלוף ענאד א-דרוויש נפגשה עם סגן מפקד כוח המשימה של הקואליציה הבינלאומית לתיאום המאבק בטרור. במקביל מופעלים מאמצים אמריקניים בהובלת טראמפ לקידום הסדר ביטחוני בין ישראל למשטר אחמד א-שרע בסוריה, תוך דיונים על אפשרות לנסיגה ישראלית חלקית או חזרה לקווי 1974 תמורת הסדרי ביטחון.",
     "axis": "סוריה - מדיני וביטחוני",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-31T11:24:32+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-31T11:24:32+00:00",
     "last_update_at": "2026-12-31T21:43:01+00:00",
     "what_is_not_verified": "הדיווחים שלפיהם ראש ממשלת ישראל איזנקוט הסכים לדון בנסיגה חלקית משטחים תמורת ביטחון מבוססים על הדלפות ממקורות אמריקניים ואינם מאושררים רשמית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "fh_605591a8154e091a",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/22188264",
       "published_at": "2026-12-31T21:43:01+00:00"
      },
      {
       "source_id": "src_anadolu",
       "source_root_id": "fh_605591a8154e091a",
       "url": "https://www.aa.com.tr/en/middle-east/syrian-army-us-led-coalition-delegation-discuss-coordinating-counterterrorism-efforts/4177539",
       "published_at": "2026-12-31T21:35:25+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "fh_605591a8154e091a",
       "url": "https://www.walla.co.il/news/military/383968841",
       "published_at": "2026-12-31T11:24:32+00:00"
      }
     ],
     "places": [
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      }
     ]
    }
   ],
   "not_verified": [
    "מספר הפצועים וההרוגים המדויק מקרב חיילי צבא לבנון בהשלכת הרימון ברחוב בליס בביירות",
    "הטענה הישראלית כי סיור צבאי הותקף באש לפני הפשיטה על הכפר עבדין בסוריה",
    "נכונות ראש ממשלת ישראל איזנקוט לדון בנסיגה חלקית משטחי סוריה כפי שדווח ממקורות אמריקניים",
    "הדיווח הלבנוני על מתן אור ירוק אמריקני למבצע קרקעי ישראלי בעומק לבנון",
    "הטענה להימצאות או היעדרות אמל\"ח באוטובוס שהותקף על ידי ישראל בצפון לבנון"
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
     "value": 3.378,
     "unit": "ILS",
     "change_pct": 1.66,
     "source_id": "src_ecb",
     "as_of": "2026-12-31T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "חזבאללה",
     "declared": [
      "שמירה על נשק הארגון ומעמדו ככוח מגן מול ישראל",
      "סיכול החלטות ממשלת לבנון לפריקת נשקו והעמדת אנשיו לדין",
      "המשך המאבק הצבאי נגד תקיפות צה\"ל בלבנון"
     ],
     "inferred": [
      "הפעלת כוח אזרחי ואלים ברחובות ביירות כדי להרתיע את צבא לבנון והממשלה מצעדי אכיפה",
      "שימור חופש הפעולה וההתחמשות למרות פגיעות קשות בפיקודו הבכיר"
     ],
     "forecast": [
      "החרפת העימותים מול כוחות הביטחון הלבנוניים אם תוגבר האכיפה סביב פירוק הנשק",
      "ניסיונות להוציא לפועל תגובות ממוקדות נגד פעילות צה\"ל בדרום לבנון"
     ]
    },
    {
     "actor": "מדינת ישראל",
     "declared": [
      "שמירה על אזור חיץ וביטחון הגבול בצפון",
      "מניעת התעצמות מחדש של חזבאללה בדרום לבנון",
      "סיכול איומי טרור במרחב הגבול עם סוריה"
     ],
     "inferred": [
      "ניצול ואקום ביטחוני עם יציאת יוניפי\"ל להגברת חופש הפעולה ההתקפי בדרום לבנון",
      "הפעלת מנופי לחץ צבאיים על השלטון החדש בדמשק כדי לעצב הסדר גבול נוח ונסיגה מותנית בהסדרי ביטחון"
     ],
     "forecast": [
      "המשך פשיטות מקומיות בדרעא וקוניטרה לסיכול התארגנויות חמושות",
      "הרחבת התקיפות בעומק לבנון אם ייכשלו המאמצים המקומיים לריסון חזבאללה"
     ]
    },
    {
     "actor": "ממשלת סוריה (משטר אחמד א-שרע)",
     "declared": [
      "דרישה לנסיגת כל כוחות ישראל משטחי סוריה שנכבשו ופנייה למועצת הביטחון",
      "המשך המאבק הבינלאומי בארגוני הטרור בשיתוף הקואליציה",
      "שיקום הכלכלה והסרת מכסים על ציוד חקלאי ותעשייתי"
     ],
     "inferred": [
      "שאיפה לקבלת לגיטימציה בינלאומית והסרת סנקציות באמצעות שיתוף פעולה עם ארצות הברית",
      "רצון להשיג נסיגה ישראלית באמצעות משא ומתן בתיווך אמריקני תוך הימנעות מהסלמה צבאית רחבה"
     ],
     "forecast": [
      "המשך תיאום ביטחוני מול כוחות הקואליציה נגד דאעש",
      "בחינת ערוצי הידברות עקיפים עם ישראל דרך וושינגטון להסדרת הגבול"
     ]
    },
    {
     "actor": "ממשלת לבנון וצבא לבנון",
     "declared": [
      "ביסוס הריבונות הממלכתית ואיסור על נשיאת נשק ללא רישוי",
      "הכחשת הימצאות אמצעי לחימה במטרות אזרחיות שהותקפו",
      "מניעת מלחמת אזרחים ושמירה על הסדר הציבורי"
     ],
     "inferred": [
      "ניסיון לתמרן בין לחץ אמריקני וישראלי לפירוק חזבאללה לבין החשש מהתלקחות פנימית כוללת",
      "היערכות לפריסת כוחות בדרום לבנון עם השלמת נסיגת יוניפי\"ל"
     ],
     "forecast": [
      "המשך חיכוך מוגבל עם מפגיני חזבאללה תוך הימנעות משימוש בכוח קטלני נרחב",
      "קושי גובר בשליטה על הביטחון בדרום ללא סיוע או כוח חיץ בינלאומי"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/170242/",
     "accessed_at": "2027-01-01T00:51:33+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/guterres-praises-un-force-lebanon-its-mandate-ends",
     "accessed_at": "2027-01-01T00:51:33+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/middle-east/syrian-army-us-led-coalition-delegation-discuss-coordinating-counterterrorism-efforts/4177539",
     "accessed_at": "2027-01-01T00:51:33+00:00"
    },
    {
     "source_id": "src_dailysabah",
     "url": "https://www.dailysabah.com/politics/diplomacy/turkiye-condemns-israeli-attacks-on-southern-syria-urges-pullout",
     "accessed_at": "2027-01-01T00:51:33+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261231-guterres-hails-un-peacekeepers-in-lebanon-before-mandate-expires",
     "accessed_at": "2027-01-01T00:51:33+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/geopolitics/article/22188264",
     "accessed_at": "2027-01-01T00:51:33+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/hezbollah-supporters-block-beirut-roads-fresh-disarmament-protest",
     "accessed_at": "2027-01-01T00:51:33+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/israeli-forces-injure-civilian-abduct-two-others-syria",
     "accessed_at": "2027-01-01T00:51:33+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/136202",
     "accessed_at": "2027-01-01T00:51:33+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50898",
     "accessed_at": "2027-01-01T00:51:33+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383968841",
     "accessed_at": "2027-01-01T00:51:33+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-31T07:15:24+00:00",
  "changes": {
   "NORTH-01010051-01": {
    "kind": "new"
   },
   "NORTH-01010051-02": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "ירי לעבר כוחות צה\"ל בדרום סוריה",
    "score": 1.0
   },
   "NORTH-01010051-03": {
    "kind": "possible",
    "prev": "סיום מנדט יוניפי\"ל בלבנון",
    "score": 0.467
   },
   "NORTH-01010051-04": {
    "kind": "new"
   },
   "NORTH-01010051-05": {
    "kind": "new"
   }
  }
 }
};
