/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-22T0945__yemen-202612220945.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-22T09:45:43+00:00",
   "window": {
    "from": "2026-12-21T09:45:43+00:00",
    "to": "2026-12-22T09:45:43+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "yemen-202612220945"
   },
   "summary": "הלחימה בתימן ובחזית מול סעודיה מתאפיינת בהסלמה משמעותית, כאשר החות'ים תוקפים באמצעות כטב\"מים וטילים מטרות בסעודיה ובאזור הים האדום, בעוד הקואליציה בראשות סעודיה מגיבה בתקיפות אוויריות נרחבות. במקביל, נרשמת מצוקה הומניטרית חמורה באזורים כמו תעז בעקבות המצור והלחימה.",
   "fronts": [
    {
     "name": "חזית תימן הפנימית ותעז",
     "status": "פעיל ואינטנסיבי"
    },
    {
     "name": "החזית מול סעודיה (שיגורי טילים וכטב\"מים)",
     "status": "פעיל"
    },
    {
     "name": "מרחב הים האדום ומצר באב אל-מנדב",
     "status": "פעיל ומתוח"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12220945-01",
     "title": "תקיפות והסלמה סביב העיר תעז",
     "summary": "התחדשות הלחימה סביב העיר תעז בתימן, כולל תקיפות אוויריות מצד הקואליציה ועימותים קקשים.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T23:33:53+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-21T23:33:53+00:00",
     "last_update_at": "2026-12-22T09:07:35+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק בכל תקרית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_ca944c414571bad3",
       "url": "https://www.aljazeera.com/news/2026/12/22/saudi-led-coalition-strikes-houthi-targets-as-un-warns-of-taiz-famine?traffic_source=rss",
       "published_at": "2026-12-22T09:07:35+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_ca944c414571bad3",
       "url": "https://www.newarab.com/news/us-approves-possible-sale-saudi-ballistic-missile-warning",
       "published_at": "2026-12-22T08:29:09+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_ca944c414571bad3",
       "url": "https://www.sabanew.net/viewstory/158174",
       "published_at": "2026-12-22T00:00:39+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_27b46d68483ea24c",
       "url": "https://www.sabanew.net/viewstory/158173",
       "published_at": "2026-12-21T23:33:53+00:00"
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
     "id": "YEMEN-12220945-02",
     "title": "יירוט טילים וכטב\"מים שהושקו לעבר סעודיה",
     "summary": "הקואליציה בראשות סעודיה הודיעה על יירוט והשמדת טילים בליסטיים וכטב\"מים שכוון לעבר ערב הסעודית וריאד.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-21T22:16:35+00:00",
     "last_update_at": "2026-12-21T23:09:38+00:00",
     "what_is_not_verified": "היקף הנזק המלא בשטח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_30801fc7176b3b29",
       "url": "https://www.sabanew.net/viewstory/158171",
       "published_at": "2026-12-21T23:09:38+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_16d64abcde13877e",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-it-intercepted-drones-targeting-riyadh",
       "published_at": "2026-12-21T22:49:16+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_30801fc7176b3b29",
       "url": "https://t.me/alexmehacarmel/50638",
       "published_at": "2026-12-21T22:16:35+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12220945-03",
     "title": "תקיפה על נמל ג'אזאן",
     "summary": "פגיעת קוז'ייל עוין בנמל ג'אזאן שבדרום סעודיה גרמה להרג אדם אחד ולפציעת אחרים.",
     "axis": "תימן והחות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T11:01:47+00:00",
     "last_update_at": "2026-12-21T11:01:47+00:00",
     "what_is_not_verified": "זהות כלל הנפגעים המלאה מעבר למדווח",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_68f5f34ff433eccd",
       "url": "https://www.newarab.com/news/saudi-says-strike-jazan-port-sunday-killed-one-person",
       "published_at": "2026-12-21T11:01:47+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענות על רשת הברחת אמצעי לחימה דרך ג'יבוטי",
    "מספר הנפגעים המדויק בכל תקיפה בתימן ובסעודיה"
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
     "value": 3.325,
     "unit": "ILS",
     "change_pct": 0.23,
     "source_id": "src_ecb",
     "as_of": "2026-12-21T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים",
     "declared": [
      "תגובה על תקיפות הקואליציה בתימן",
      "פגיעה בתשתיות אנרגיה ומסחר של סעודיה"
     ],
     "inferred": [
      "שימור השליטה בקו החוף של הים האדום ובבאב אל-מנדב",
      "הפעלת לחץ על סעודיה ובעלות בריתה במסגרת העימות האזורי"
     ],
     "forecast": [
      "המשך ניסיונות תקיפה לעבר סעודיה",
      "המשך הלחימה הקרקעית והמצור סביב תעז"
     ]
    },
    {
     "actor": "הקואליציה בראשות סעודיה",
     "declared": [
      "תגובה תקיפה על מתקפות החות'ים נגד אזרחים ותשתיות",
      "פגיעה ביעדי אספקה ותשתיות של החות'ים"
     ],
     "inferred": [
      "בלימת ההתקדמות החות'ית באזור חוף הים האדום ומצר באב אל-מנדב",
      "הגנה על מתקני האנרגיה והכלכלה של הממלכה"
     ],
     "forecast": [
      "המשך התקיפות האוויריות נגד מעוזי החות'ים בתימן",
      "חיזוק מערכות ההגנה האווירית והמותרות של סעודיה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/22/saudi-led-coalition-strikes-houthi-targets-as-un-warns-of-taiz-famine?traffic_source=rss",
     "accessed_at": "2026-12-22T09:45:43+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-led-coalition-says-it-intercepted-drones-targeting-riyadh",
     "accessed_at": "2026-12-22T09:45:43+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/saudi-says-strike-jazan-port-sunday-killed-one-person",
     "accessed_at": "2026-12-22T09:45:43+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/158171",
     "accessed_at": "2026-12-22T09:45:43+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50638",
     "accessed_at": "2026-12-22T09:45:43+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-21T06:24:04+00:00",
  "changes": {
   "YEMEN-12220945-01": {
    "kind": "possible",
    "prev": "דיווחים על פגיעה באזרחים ולחימה במחוז תעז",
    "score": 0.633
   },
   "YEMEN-12220945-02": {
    "kind": "new"
   },
   "YEMEN-12220945-03": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-22T0930__iran-202612220930.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-22T09:30:22+00:00",
   "window": {
    "from": "2026-12-21T09:30:22+00:00",
    "to": "2026-12-22T09:30:22+00:00"
   },
   "model": {
    "name": "gemini-3.7-flash",
    "run_id": "iran-202612220930"
   },
   "summary": "העימות בין איראן לבין ארה\"ב וישראל מתרחב וכולל סיכולים ממוקדים של אנשי מקצוע וקצינים באיראן ובעיראק, לצד פעולות תגמול ישירות של משמרות המהפכה נגד מטרות צבאיות אמריקניות במפרץ. במקביל נרשמת החרפה בלוחמה הימית במצר הורמוז, כאשר בישראל ובארה\"ב נבחנים צעדי ההמשך ומתקיימים מגעים ברמת ההנהגה לתיאום מבצעי נוסף.",
   "fronts": [
    {
     "name": "זירת איראן הישירה",
     "status": "חיסולים ממוקדים בתוך המדינה, כוננות גבוהה ואיומים בהסלמה צבאית"
    },
    {
     "name": "זירת המפרץ וכווית",
     "status": "ירי טילים וכטב\"מים לעבר בסיסים אמריקניים ופגיעות מכליות במצר הורמוז"
    },
    {
     "name": "הזירה העיראקית",
     "status": "תקיפות אוויריות נגד פעילי מיליציות פרו-איראניות ויועצים איראנים בדרום המדינה"
    }
   ],
   "events": [
    {
     "id": "IRAN-12220930-01",
     "title": "סיכול או מות מדען כימיה בפיצוץ רכב מערבית לטהראן",
     "summary": "מדען איראני בשם רזא שהראבי פרהאני נהרג בפיצוץ רכב באזור ספאדשת מערבית לטהראן, על רקע עיסוק חברתו בחומרים כימיים המפוקחים באמנת הנשק הכימי.",
     "axis": "איראן - ישראל/ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T15:49:28+00:00",
     "last_update_at": "2026-12-22T08:59:57+00:00",
     "what_is_not_verified": "זהות המבצעים אינה מאומתת, וכן הועלו דיווחים סותרים לגבי זהותו המדויקת של ההרוג (מהנדס חלל מול כימאי).",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/22115881",
       "published_at": "2026-12-22T08:59:57+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612218615",
       "published_at": "2026-12-22T08:49:47+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383966982",
       "published_at": "2026-12-22T08:23:58+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.iranintl.com/en/202612217216",
       "published_at": "2026-12-21T21:36:00+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/lelotsenzura/95432",
       "published_at": "2026-12-21T18:09:29+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135667",
       "published_at": "2026-12-21T15:49:28+00:00"
      }
     ],
     "places": [
      {
       "name": "ספאדשת, איראן",
       "lat": 35.6924,
       "lon": 50.8483
      },
      {
       "name": "טהראן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    },
    {
     "id": "IRAN-12220930-02",
     "title": "תקיפה מהאוויר נגד אנשי גדודי חזבאללה ואזרחים איראנים בעיראק",
     "summary": "ארבעה בני אדם, בהם פעיל בכיר במיליציית גדודי חזבאללה העיראקית ויועצים או אזרחים איראנים, נהרגו בתקיפת כלי טיס על רכבם במחוז ד'י קאר בעיראק.",
     "axis": "עיראק - ארה\"ב/ישראל",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T16:45:40+00:00",
     "last_update_at": "2026-12-22T07:46:29+00:00",
     "what_is_not_verified": "זהות התוקפים אינה מאומתת רשמית, אף שיוחסה לארה\"ב או לישראל.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_a406a3ad0b2baf70",
       "url": "https://www.al-monitor.com/originals/2026/12/irans-security-chief-promises-revenge-hasty-assassinations",
       "published_at": "2026-12-22T07:46:29+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_a406a3ad0b2baf70",
       "url": "https://t.me/abualiexpress/135699",
       "published_at": "2026-12-22T07:45:11+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_a406a3ad0b2baf70",
       "url": "https://www.al-monitor.com/originals/2026/12/drone-strike-iraq-kills-kataeb-hezbollah-commander-3-iranians",
       "published_at": "2026-12-22T03:30:20+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_a406a3ad0b2baf70",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/iraqs-kataib-hezbollah-accuses-us-israel-killing-four-its-members",
       "published_at": "2026-12-21T22:43:54+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_bfac3cf6f2cd738d",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/baghdad-condemns-killing-iranian-citizens-iraq",
       "published_at": "2026-12-21T21:36:58+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "fh_a406a3ad0b2baf70",
       "url": "https://t.me/alexmehacarmel/50635",
       "published_at": "2026-12-21T18:49:26+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "fh_a406a3ad0b2baf70",
       "url": "https://t.me/abualiexpress/135673",
       "published_at": "2026-12-21T16:45:40+00:00"
      }
     ],
     "places": [
      {
       "name": "בצרה, עיראק",
       "lat": 30.4952,
       "lon": 47.8091
      }
     ]
    },
    {
     "id": "IRAN-12220930-03",
     "title": "משמרות המהפכה תקפו סוללת פטריוט אמריקנית בכווית",
     "summary": "חיל האוויר והחלל של משמרות המהפכה שיגר טילים וכטב\"מים ופגע בסוללת הגנה אווירית פטריוט בבסיס עלי אל-סאלם בכווית, בתגובה לפעולה אמריקנית בג'אסק שבדרום איראן.",
     "axis": "איראן - המפרץ/ארה\"ב",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T21:45:55+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T21:45:55+00:00",
     "last_update_at": "2026-12-22T08:14:20+00:00",
     "what_is_not_verified": "מידת הנזק המדויקת לסוללת הפטריוט אינה מאומתת ממקור אמריקני או עצמאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_b769b87de63ac90d",
       "url": "https://www.aljazeera.com/news/2026/12/22/irans-irgc-says-it-hits-us-patriot-missile-site-at-kuwait-military?traffic_source=rss",
       "published_at": "2026-12-22T08:14:20+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "fh_b769b87de63ac90d",
       "url": "https://en.irna.ir/news/86356496/Iran-targets-US-Patriot-system-in-Kuwait-in-response-to-US-aggression",
       "published_at": "2026-12-22T07:23:29+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "fh_b769b87de63ac90d",
       "url": "https://www.ynet.co.il/news/article/r1wct5dbqg",
       "published_at": "2026-12-22T07:06:10+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_b769b87de63ac90d",
       "url": "https://www.aljazeera.com/video/newsfeed/2026/12/22/sirens-sound-as-kuwait-comes-under-iranian-attack?traffic_source=rss",
       "published_at": "2026-12-22T00:20:07+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_b769b87de63ac90d",
       "url": "https://www.aljazeera.com/news/liveblog/2026/12/22/iran-war-live-irgc-claims-kuwait-attack-3-iranians-killed-in-iraq-strike?traffic_source=rss",
       "published_at": "2026-12-22T00:00:00+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "fh_b769b87de63ac90d",
       "url": "https://t.me/lelotsenzura/95434",
       "published_at": "2026-12-21T21:45:55+00:00"
      }
     ],
     "places": [
      {
       "name": "בסיס חיל האוויר עלי אל-סאלם, כווית",
       "lat": 29.3498,
       "lon": 47.5202
      },
      {
       "name": "כווית סיטי, כווית",
       "lat": 29.3797,
       "lon": 47.9734
      },
      {
       "name": "ג'אסק, איראן",
       "lat": 25.6436,
       "lon": 57.7746
      }
     ]
    },
    {
     "id": "IRAN-12220930-04",
     "title": "פיצוצי מכליות מוקשים במצר הורמוז",
     "summary": "משמרות המהפכה דיווחו כי שתי מכליות נפט נפגעו והתפוצצו לאחר שפגעו במוקשים במזרח ובמערב מצר הורמוז, על רקע ריבוי פגיעות בכלי שיט במרחב.",
     "axis": "מצר הורמוז והמפרץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T14:02:10+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-21T14:02:10+00:00",
     "last_update_at": "2026-12-21T22:24:55+00:00",
     "what_is_not_verified": "זהות המכליות ומיקום הנחת המוקשים המדויק אינם מפורטים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_b858373e505c3559",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/two-tankers-explode-hormuz-iran-says",
       "published_at": "2026-12-21T22:24:55+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "fh_b858373e505c3559",
       "url": "https://www.bbc.co.uk/news/articles/cmn002vzxyg9o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-21T14:02:10+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12220930-05",
     "title": "איומי הנהגת הביטחון באיראן בנקמה על הסיכולים",
     "summary": "מזכיר המועצה העליונה לביטחון לאומי באיראן, מוחסן רזאי, איים כי תגובה כואבת תופנה כלפי אויבי ארצו שפנו לחיסולים לאחר כישלונותיהם הצבאיים והכלכליים.",
     "axis": "איראן - ישראל/ארה\"ב",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T07:06:10+00:00",
     "last_update_at": "2026-12-22T09:15:52+00:00",
     "what_is_not_verified": "לא צוין — יש להתייחס כלא מאומת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_irna",
       "source_root_id": "fh_525d5a845dc546c4",
       "url": "https://en.irna.ir/news/86356691/Iran-s-security-chief-vows-painful-retaliation-against-enemies",
       "published_at": "2026-12-22T09:15:52+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_525d5a845dc546c4",
       "url": "https://www.al-monitor.com/originals/2026/12/irans-security-chief-promises-revenge-hasty-assassinations",
       "published_at": "2026-12-22T07:46:29+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "fh_525d5a845dc546c4",
       "url": "https://www.ynet.co.il/news/article/r1wct5dbqg",
       "published_at": "2026-12-22T07:06:10+00:00"
      }
     ],
     "places": [
      {
       "name": "טהראן, איראן",
       "lat": 35.6893,
       "lon": 51.3896
      }
     ]
    },
    {
     "id": "IRAN-12220930-06",
     "title": "פגישת ראש ממשלת ישראל ונשיא ארה\"ב בנושא המערכה מול איראן",
     "summary": "ראש הממשלה גדי איזנקוט יצא לפגישה בארה\"ב עם הנשיא דונלד טראמפ באחוזת מאר-א-לאגו לדיון בהמשך הפעולות מול האיום האיראני ובזירות האזוריות.",
     "axis": "ישראל - ארה\"ב מול איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-22T03:24:45+00:00",
     "last_update_at": "2026-12-22T08:34:37+00:00",
     "what_is_not_verified": "תוכן ההחלטות המבצעיות שיתקבלו בין המנהיגים טרם נקבע.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "fh_10f288d33e3845c3",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/22115869",
       "published_at": "2026-12-22T08:34:37+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "fh_10f288d33e3845c3",
       "url": "https://www.al-monitor.com/originals/2026/12/trump-israels-eisenkot-meet-first-time-iran-and-gaza-agenda",
       "published_at": "2026-12-22T06:46:28+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "fh_ecfe7c00320be236",
       "url": "https://www.ynet.co.il/news/article/hji0qsvwxl",
       "published_at": "2026-12-22T03:24:45+00:00"
      }
     ],
     "places": [
      {
       "name": "פאלם ביץ', ארה\"ב",
       "lat": 26.628,
       "lon": -80.4494
      }
     ]
    }
   ],
   "not_verified": [
    "שאלת האחראי הישיר לפיצוץ הרכב של המדען סמוך לטהראן",
    "היקף הנזק והנפגעים בתקיפת משמרות המהפכה על מערכת הפטריוט בכווית",
    "נסיבות פיצוצי המכליות במצר הורמוז ומבצעי המיקוש",
    "זהות הגורם המדויק שביצע את התקיפה האווירית נגד אנשי גדודי חזבאללה בדרום עיראק"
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
     "value": 3.325,
     "unit": "ILS",
     "change_pct": 0.23,
     "source_id": "src_ecb",
     "as_of": "2026-12-21T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "גביית מחיר כואב והפעלת נקמה על סיכול אנשיה",
      "תגובה צבאית מדויקת נגד תוקפנות אמריקנית באזור"
     ],
     "inferred": [
      "שימור כוח ההרתעה של המשטר מול לחץ צבאי ישראלי ואמריקני",
      "איום על נתיבי הסחר הימיים במפרץ כאמצעי לחץ על הכלכלה העולמית"
     ],
     "forecast": [
      "המשך שיגורי טילים לעבר נכסים אמריקניים באזור המפרץ ומינוף מיליציות בעיראק לתגובה מקבילה"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "המשך הסיכולים הממוקדים של בכירים ותשתיות איום",
      "מניעת התעצמות צבאית של שלוחות איראן ושמירה על חופש פעולה ביטחוני"
     ],
     "inferred": [
      "תיאום מכת פתע או פעולה צבאית משותפת ונרחבת עם ארה\"ב לפגיעה ביכולות אסטרטגיות באיראן",
      "החלשת המערכים הטכנולוגיים והצבאיים האיראניים בעוד הממשל המקומי נתון בלחץ פנימי"
     ],
     "forecast": [
      "חיזוק שיתוף הפעולה המבצעי עם וושינגטון לצד המשך פעילות ממוקדת של סיכולים ושיבוש תוכניות צבאיות"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/liveblog/2026/12/22/iran-war-live-irgc-claims-kuwait-attack-3-iranians-killed-in-iraq-strike?traffic_source=rss",
     "accessed_at": "2026-12-22T09:30:22+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/trump-israels-eisenkot-meet-first-time-iran-and-gaza-agenda",
     "accessed_at": "2026-12-22T09:30:22+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cmn002vzxyg9o?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-22T09:30:22+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612217216",
     "accessed_at": "2026-12-22T09:30:22+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86356691/Iran-s-security-chief-vows-painful-retaliation-against-enemies",
     "accessed_at": "2026-12-22T09:30:22+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/geopolitics/article/22115869",
     "accessed_at": "2026-12-22T09:30:22+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/two-tankers-explode-hormuz-iran-says",
     "accessed_at": "2026-12-22T09:30:22+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135673",
     "accessed_at": "2026-12-22T09:30:22+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50635",
     "accessed_at": "2026-12-22T09:30:22+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95434",
     "accessed_at": "2026-12-22T09:30:22+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383966982",
     "accessed_at": "2026-12-22T09:30:22+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/hji0qsvwxl",
     "accessed_at": "2026-12-22T09:30:22+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-21T19:56:05+00:00",
  "changes": {
   "IRAN-12220930-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הבהרות בנוגע לזהות הרוג בפיצוץ רכב באיראן",
    "score": 1.0
   },
   "IRAN-12220930-02": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "תקיפת כלי רכב בדרום עיראק והריגת אזרחים איראנים ובכירי מיליציות",
    "score": 1.0
   },
   "IRAN-12220930-03": {
    "kind": "new"
   },
   "IRAN-12220930-04": {
    "kind": "down",
    "from": "verified",
    "to": "shared_root",
    "prev": "שיא בתקיפות כלי שיט במצרי הורמוז ובצפון המפרץ",
    "score": 1.0
   },
   "IRAN-12220930-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "פניית איראן למועצת הביטחון בעקבות סיוע איחוד האמירויות לתקיפות",
    "score": 0.817
   },
   "IRAN-12220930-06": {
    "kind": "up",
    "from": "shared_root",
    "to": "verified",
    "prev": "הכנות לפגישת ראש ממשלת ישראל ונשיא ארצות הברית",
    "score": 0.65
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-22T0942__ukraine-202612220942.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-22T09:42:49+00:00",
   "window": {
    "from": "2026-12-21T09:42:49+00:00",
    "to": "2026-12-22T09:42:49+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "ukraine-202612220942"
   },
   "summary": "הלחימה בין צבא רוסיה לצבא אוקראינה נמשכת בעוצמה גבוהה עם מאות עימותים קרביים בקווי המגע במזרח ומתקפות אוויריות נרחבות על תשתיות וריכוזי אוכלוסייה בעורף האוקראיני. אוקראינה הגבירה את הלחץ על צירי האספקה הרוסיים בדרום ובחצי האי קרים באמצעות פגיעה בגשרים ושימוש מבצעי ראשון בטיל בליסטי מייצור עצמי, לצד טענות להחזרת שטחים במזרח. במקביל מתרחבת המערכה העקיפה סביב אספקת הנשק האירופית ופריסת מערכות הגנה במדינות הגובלות באזור העימות.",
   "fronts": [
    {
     "name": "גזרת קונסטנטינובקה ומזרח דונבאס",
     "status": "קרבות עזים במוקד החזית, עם עשרות היתקלויות יומיות ופעולות תקיפה נגדיות במסגרת מבצע אוקראיני מקומי"
    },
    {
     "name": "חזית הדרום ומבואות חצי האי קרים",
     "status": "פגיעות בכטב\"מים וטילים בגשרים המחברים בין קרים למחוז חרסון והשבתת תנועת הרכבות בגשר קרים"
    },
    {
     "name": "מרחב זפוריז'יה",
     "status": "הפגזות ושיגורי טילים חוזרים ונשנים על מבנים ותשתיות אזרחיות ותקשורתיות סמוך לקו המגע"
    },
    {
     "name": "מרחב הים השחור וגבול רומניה",
     "status": "חדירות כטב\"מים ותגבור מערכי יירוט ולוחמה אלקטרונית על ידי מדינות נאט\"ו"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12220942-01",
     "title": "שיגור מבצעי ראשון של טיל בליסטי אוקראיני מדגם FP-7 לעבר יעד רוסי",
     "summary": "נשיא אוקראינה הודיע על שימוש מבצעי ראשון ומוצלח בטיל בליסטי מייצור מקומי נגד מטרה צבאית רוסית, שלפי ניתוח מקורות גלויים פגע במתחמי נופש ששימשו כוחות רוסיים בין הכפרים לזורנה ופרימורסקה.",
     "axis": "חזית הדרום",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T09:03:00+00:00",
     "last_update_at": "2026-12-22T09:40:23+00:00",
     "what_is_not_verified": "מידת הפגיעה המדויקת והנזק ביעד לא אומתו באופן עצמאי מעבר להצהרות אוקראיניות וניתוחי מודיעין גלוי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4197794-zelensky-ukraine-uses-fp7-ballistic-missile-for-first-time-to-strike-russian-target.html",
       "published_at": "2026-12-22T09:40:23+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-successfully-uses-domestically-produced-ballistic-missile-against-russia-for-1st-time-zelensky-says/",
       "published_at": "2026-12-22T09:04:33+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/22/8068858/",
       "published_at": "2026-12-22T09:03:00+00:00"
      }
     ],
     "places": [
      {
       "name": "לזורנה, אוקראינה",
       "lat": 46.0861,
       "lon": 32.5276
      },
      {
       "name": "פרימורסקה, אוקראינה",
       "lat": 45.9706,
       "lon": 30.2824
      }
     ]
    },
    {
     "id": "UKRAINE-12220942-02",
     "title": "תקיפת כטב\"מים על גשר לשון ערבט בהניצ'סק והשבתת תנועת רכבות בגשר קרים",
     "summary": "המושל מטעם רוסיה במחוז חרסון דיווח על תקיפה של למעלה מעשרה כטב\"מים אוקראיניים לעבר גשר המוביל ללשון ערבט שגרמה להשבתת התנועה, במקביל להשבתת תנועת הרכבות בגשר קרים בעקבות פגיעה קודמת.",
     "axis": "חצי האי קרים ודרום אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T09:41:29+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-21T09:41:29+00:00",
     "last_update_at": "2026-12-22T08:44:34+00:00",
     "what_is_not_verified": "היקף הנזק המדויק בגשרים והצפי לחזרת התנועה לסדרה המלא אינם מאומתים באופן עצמאי.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/ukraine-reportedly-strikes-bridge-linking-crimea-to-russian-occupied-part-of-kherson-oblast/",
       "published_at": "2026-12-22T08:44:34+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/22/ukraine-s-military-attacks-bridge-connecting-crimea-to-occupied-part-of-kherson-region",
       "published_at": "2026-12-22T08:33:51+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/21/russia-suspends-rail-traffic-kerch-bridge-ukraine-strike",
       "published_at": "2026-12-21T13:49:18+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cxnvvyqjeldzo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-21T09:41:29+00:00"
      }
     ],
     "places": [
      {
       "name": "הניצ'סק, אוקראינה",
       "lat": 46.1662,
       "lon": 34.8089
      },
      {
       "name": "קרץ', קרים",
       "lat": 45.3563,
       "lon": 36.4671
      }
     ]
    },
    {
     "id": "UKRAINE-12220942-03",
     "title": "מתקפת כטב\"מים וטילים רוסית נרחבת על יעדים ותשתיות באוקראינה",
     "summary": "רוסיה שיגרה 154 כטב\"מים ושורת טילי תקיפה שגרמו להרוגים ולפצועים, לפגיעות ברשתות תקשורת ובמבנים בזפוריז'יה, כאשר מערכות ההגנה האווירית יירטו 114 מהכטב\"מים.",
     "axis": "העורף האוקראיני וזפוריז'יה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T12:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T12:00:00+00:00",
     "last_update_at": "2026-12-22T08:12:00+00:00",
     "what_is_not_verified": "מספר הנפגעים הכולל המדויק ומידת הפגיעה בכלל יעדי התשתית האזרחית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/22/8068843/",
       "published_at": "2026-12-22T08:12:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4197722-air-defences-shoot-down-114-russian-drones-launched-against-ukraine-since-evening.html",
       "published_at": "2026-12-22T08:00:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "or_unknown_origin",
       "url": "https://kyivindependent.com/russian-attacks-kill-7-injure-71-across-ukraine-over-past-day-as-russian-forces-launch-6-missile-strikes-on-zaporizhzhia-oblast/",
       "published_at": "2026-12-22T06:54:38+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/cqrkkm5v2038o?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-21T18:35:49+00:00"
      },
      {
       "source_id": "src_un_news",
       "source_root_id": "or_unknown_origin",
       "url": "https://news.un.org/feed/view/en/story/2026/12/1169043",
       "published_at": "2026-12-21T12:00:00+00:00"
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
     "id": "UKRAINE-12220942-04",
     "title": "התעצמות הלחימה בקו המגע והתקדמות אוקראינית במזרח דונבאס",
     "summary": "נרשמו 226 היתקלויות קרביות ביממה אחת כשמוקד הלחימה בגזרת קונסטנטינובקה, לצד טענת צבא אוקראינה על השבת 100 קמ\"ר משטחי קו החזית במסגרת מבצע ויוואלדי בדונבאס.",
     "axis": "חזית המזרח / דונבאס",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-22T00:48:33+00:00",
     "last_update_at": "2026-12-22T08:43:00+00:00",
     "what_is_not_verified": "היקף השטח המדויק ששוחרר בדונבאס במסגרת המבצע האוקראיני לא אומת באופן עצמאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ukrinform.net/rubric-ato/4197767-226-clashes-reported-on-front-line-in-24-hours-with-fighting-fiercest-in-kostiantynivka-sector.html",
       "published_at": "2026-12-22T08:43:00+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/22/ukraine-war-briefing-kyiv-says-100-sq-km-of-frontline-territory-reclaimed-across-eastern-donbas",
       "published_at": "2026-12-22T00:48:33+00:00"
      }
     ],
     "places": [
      {
       "name": "קונסטנטינובקה, אוקראינה",
       "lat": 48.5349,
       "lon": 37.6924
      }
     ]
    },
    {
     "id": "UKRAINE-12220942-05",
     "title": "תיעוד שימוש רוסי ראשון בטיל השיוט הקטן פילין",
     "summary": "פורסמו צילומים רשמיים של שיגור טיל השיוט הרוסי הקטן פילין ממשגר נייד על ידי מרכז רוביקון, אשר כוון נגד מרכז שליטה והפעלת כלי טיס בלתי מאוישים של אוקראינה.",
     "axis": "חזית האוויר והטילים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T01:59:44+00:00",
     "last_update_at": "2026-12-22T01:59:44+00:00",
     "what_is_not_verified": "מיקום התקיפה המדויק ותוצאות הפגיעה בפועל במרכז השליטה האוקראיני.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50641",
       "published_at": "2026-12-22T01:59:44+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12220942-06",
     "title": "דרישה לסיום תפקידו של ולרי זלוז'ני כשגריר אוקראינה בבריטניה",
     "summary": "יועצת התקשורת של שגריר אוקראינה בבריטניה הודיעה כי עליו להתפטר מתפקידו החל מ-1 בינואר 2027 ללא נוהל מיוחד, בעקבות העובדה שלא הוענקה לו דרגה דיפלומטית של שגריר בעל סמכויות מלאות.",
     "axis": "מדיני / יחסי חוץ",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T06:44:00+00:00",
     "last_update_at": "2026-12-22T07:46:41+00:00",
     "what_is_not_verified": "האם זלנסקי יחתום על הצו הרשמי עד המועד הנקוב.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2239161",
       "published_at": "2026-12-22T07:46:41+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/22/8068835/",
       "published_at": "2026-12-22T06:44:00+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12220942-07",
     "title": "הריגת מתנדב בינוי אוקראיני בתקיפת רכב סמוך לקרמטורסק",
     "summary": "מתנדב בינוי בן 50 מארגון הסיוע מזרח SOS נהרג ב-18 בדצמבר כאשר הרכב שבו נסע נפגע מתקיפה רוסית בסמוך לעיר קרמטורסק במחוז דונצק.",
     "axis": "חזית המזרח / דונצק",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-18T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-22T08:30:00+00:00",
     "last_update_at": "2026-12-22T08:30:00+00:00",
     "what_is_not_verified": "סוג החימוש המדויק שפגע ברכב הספציפי של המתנדב.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_sos",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/22/8068847/",
       "published_at": "2026-12-22T08:30:00+00:00"
      }
     ],
     "places": [
      {
       "name": "קרמטורסק, אוקראינה",
       "lat": 48.7389,
       "lon": 37.5844
      }
     ]
    },
    {
     "id": "UKRAINE-12220942-08",
     "title": "חשיפת נתוני נפילת חיילים רוסים בשבי אוקראיני פעם שנייה ברציפות",
     "summary": "מיזם אוקראיני דיווח כי 33 אנשי צבא רוסים מוחזקים בשבי לאחר שנכנעו בשנית לאחר שחרורם בעסקאות חילופי שבויים קודמות, לצד רשימת שמות של מאות משוחררים שנהרגו לאחר שובם לחזית.",
     "axis": "עורף הלחימה ושבויי מלחמה",
     "claim_type": "data",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-22T08:22:02+00:00",
     "last_update_at": "2026-12-22T08:22:02+00:00",
     "what_is_not_verified": "אמיתות כלל הנתונים המלאים על מספר החיילים שנהרגו לאחר שחרורם מול מאגרי המידע הרשמיים ברוסיה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/22/ukraine-holds-33-russian-pows-who-surrendered-a-second-time-ukrainian-project-says-after-being-released-the-first-time-they-were-sent-back-to-fight",
       "published_at": "2026-12-22T08:22:02+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12220942-09",
     "title": "הגברת אמצעי האבטחה בחברות ביטחוניות באירופה מפני חבלות רוסיות",
     "summary": "חברות ביטחוניות אירופיות המספקות ציוד צבאי לאוקראינה הידקו את אמצעי האבטחה הפיזיים והדיגיטליים בעקבות אזהרות סוכנויות ביון מפני פעולות חבלה, תקיפות סייבר וניסיונות התנקשות מטעם רוסיה.",
     "axis": "הזירה הבינלאומית והסיוע הצבאי",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-22T07:00:59+00:00",
     "last_update_at": "2026-12-22T09:04:28+00:00",
     "what_is_not_verified": "מעורבות ישירה של סוכנויות מודיעין רוסיות בכלל המקרים והאיומים שצוינו, שמוכחשת על ידי מוסקבה.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_meduza",
       "source_root_id": "or_unknown_origin",
       "url": "https://meduza.io/en/news/2026/12/22/european-defense-companies-step-up-security-amid-threats-from-russia",
       "published_at": "2026-12-22T09:04:28+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/business/2026/dec/22/semley-wiltshire-village-drone-factory-rotron",
       "published_at": "2026-12-22T07:00:59+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12220942-10",
     "title": "הצבת מערכות הגנה נגד כטב\"מים של נאט\"ו בשטח רומניה",
     "summary": "מדינות נאט\"ו פרסו ברומניה מערכות לוחמה אלקטרונית ומערכות יירוט כטב\"מים כדי להתמודד עם תקיפות וחדירות למרחב האווירי בסמוך לגבול עם אוקראינה.",
     "axis": "הגנת גבולות נאט\"ו",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-21T22:21:09+00:00",
     "last_update_at": "2026-12-22T09:00:59+00:00",
     "what_is_not_verified": "המועד המדויק להפעלה מבצעית מלאה של כלל המערכות שהועברו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "or_unknown_origin",
       "url": "https://tass.com/world/2239183",
       "published_at": "2026-12-22T09:00:59+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50639",
       "published_at": "2026-12-21T22:21:09+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענת אוקראינה בדבר שחרור מדויק של 100 קמ\"ר בדונבאס במסגרת מבצע ויוואלדי",
    "מידת הנזק המדויקת שנגרמה ליעדים הצבאיים הרוסיים מפגיעת הטיל הבליסטי האוקראיני FP-7",
    "טענות על מעורבות סוכנויות מודיעין רוסיות בפיצוצים במפעל חומרי הנפץ בסרביה",
    "טענות שלפיהן תושבי מחוז חרקוב מסתירים ילדים כדי למנוע פינוי כפוי",
    "הערכות על קריסה כלכלית רוסית קרובה או צפי להפסקת הלחימה באביב"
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
     "value": 1.0707,
     "unit": "USD",
     "change_pct": 0.03,
     "source_id": "src_ecb",
     "as_of": "2026-12-21T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "אוקראינה",
     "declared": [
      "פגיעה ביעדים צבאיים של רוסיה באמצעות חימוש בליסטי וכטב\"מים מייצור עצמי",
      "החזרת שטחים כבושים במזרח דונבאס ובדרום המדינה"
     ],
     "inferred": [
      "ניתוק ושיבוש צירי האספקה הלוגיסטיים של הצבא הרוסי המובילים לחצי האי קרים",
      "הפחתת התלות המוחלטת בסיוע צבאי מערבי באמצעות פיתוח אמצעי לחימה עצמאיים"
     ],
     "forecast": [
      "המשך מיקוד מאמצי תקיפה בעומק נתיבי התחבורה והתשתיות של רוסיה בדרום",
      "החרפת האתגרים סביב שימור יציבות התשתיות האזרחיות והאנרגטיות בעונת החורף"
     ]
    },
    {
     "actor": "רוסיה",
     "declared": [
      "המשך המתקפה הצבאית להשגת יעדי הפלישה והפעלת לחץ רציף על כוחות אוקראינה בחזית",
      "שלילת האשמות על פעולות חבלה היברידיות באירופה והגדרתן כהתקפות הסברה"
     ],
     "inferred": [
      "שחיקת כושר העמידה האזרחי והאנרגטי של אוקראינה על ידי תקיפות מסיביות בעורף",
      "הרחבת הלחץ החשאי וההרתעה כלפי חברות ומדינות אירופיות המספקות נשק לקייב"
     ],
     "forecast": [
      "המשך שימוש בנחילי כטב\"מים וטילים מגוונים לפגיעה במטרות תשתית לפני סוף החורף",
      "הגברת מאמצי המיגון והמענה הלוגיסטי לנתיבי המעבר לחצי האי קרים"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cqrkkm5v2038o?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-22T09:42:49+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/business/2026/dec/22/semley-wiltshire-village-drone-factory-rotron",
     "accessed_at": "2026-12-22T09:42:49+00:00"
    },
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/russian-attacks-kill-7-injure-71-across-ukraine-over-past-day-as-russian-forces-launch-6-missile-strikes-on-zaporizhzhia-oblast/",
     "accessed_at": "2026-12-22T09:42:49+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/22/european-defense-companies-step-up-security-amid-threats-from-russia",
     "accessed_at": "2026-12-22T09:42:49+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/22/8068847/",
     "accessed_at": "2026-12-22T09:42:49+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/world/2239183",
     "accessed_at": "2026-12-22T09:42:49+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50639",
     "accessed_at": "2026-12-22T09:42:49+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4197767-226-clashes-reported-on-front-line-in-24-hours-with-fighting-fiercest-in-kostiantynivka-sector.html",
     "accessed_at": "2026-12-22T09:42:49+00:00"
    },
    {
     "source_id": "src_un_news",
     "url": "https://news.un.org/feed/view/en/story/2026/12/1169043",
     "accessed_at": "2026-12-22T09:42:49+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-21T06:13:20+00:00",
  "changes": {
   "UKRAINE-12220942-01": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "טענה רוסית לשיגור טיל אוקראיני לעבר מוסקבה",
    "score": 0.65
   },
   "UKRAINE-12220942-02": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "מתקפה אוקראינית משולבת על גשר קרים והשבתת תנועת הרכבות",
    "score": 1.0
   },
   "UKRAINE-12220942-03": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "מתקפת כטב\"מים רוסית נרחבת על אוקראינה ויירוט מרביתם",
    "score": 0.65
   },
   "UKRAINE-12220942-04": {
    "kind": "new"
   },
   "UKRAINE-12220942-05": {
    "kind": "new"
   },
   "UKRAINE-12220942-06": {
    "kind": "new"
   },
   "UKRAINE-12220942-07": {
    "kind": "possible",
    "prev": "טענה לתקיפת ספינות מסחריות סמוך לחופי רומניה",
    "score": 0.467
   },
   "UKRAINE-12220942-08": {
    "kind": "new"
   },
   "UKRAINE-12220942-09": {
    "kind": "new"
   },
   "UKRAINE-12220942-10": {
    "kind": "new"
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-22T1140__north-202612221140.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-22T11:40:37+00:00",
   "window": {
    "from": "2026-12-21T11:40:37+00:00",
    "to": "2026-12-22T11:40:37+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612221140"
   },
   "summary": "בזירה הצפונית מתעצם המתח הפוליטי והביטחוני בתוך לבנון, כאשר חיזבאללה מפעיל לחץ עממי נרחב נגד ממשלת לבנון והמערכת המשפטית בדרישה להגן על נשקו, בעוד גורמים שיעיים אחרים כדוגמת אמל אינם מיישרים קו עם המחאות. במקביל, סיום מנדט יוניפיל הקרב יוצר דריכות בינלאומית המובילה ליוזמות צרפתיות להקמת כוח חלופי, לצד דרישות מלבנון ומסוריה לנסיגת ישראל מדרום לבנון ומדרום סוריה. בחזית הדיפלומטית-אזורית, ישראל מהדקת קשרים עם קפריסין ויוון בתגובה למדיניות טורקיה ונוכחותה האזורית, בשעה שסוריה מתמקדת בשיקום תשתיות ודרישה להסרת סנקציות.",
   "fronts": [
    {
     "name": "דרום לבנון / גבול ישראל-לבנון",
     "status": "פעילות צבאית ישראלית נמשכת, לחץ בינלאומי לנסיגה לקראת סיום מנדט כוח יוניפיל"
    },
    {
     "name": "פנים לבנון (ביירות)",
     "status": "הפגנות המוניות של חיזבאללה נגד הממשלה והמערכת המשפטית, חיכוכי רחוב ומעצרי בכירים לשעבר"
    },
    {
     "name": "דרום סוריה",
     "status": "דרישה של הממשל הסורי לחזרה להסכמי 1974 ונסיגת ישראל"
    },
    {
     "name": "ישראל - טורקיה והמזרח הים-תיכוני",
     "status": "מתיחות מול טורקיה והידוק הברית הישראלית עם קפריסין ויוון"
    }
   ],
   "events": [
    {
     "id": "NORTH-12221140-01",
     "title": "הפגנת ענק של תומכי חיזבאללה בביירות ועימות עם כוחות הביטחון",
     "summary": "המוני מפגינים תומכי חיזבאללה ובעלי בריתם התכנסו במרכז ביירות במחאה על החלטות הממשלה נגד נשק הארגון. באזור קסקס נרשם עימות נקודתי עם כוחות הביטחון שכלל ירי לפיזור, ובהמשך נטען כי אחד המפגינים נהרג.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T12:02:30+00:00",
     "last_update_at": "2026-12-22T10:50:07+00:00",
     "what_is_not_verified": "המספר המדויק של המפגינים אינו מאומת ונע בין עשרות אלפים ליותר ממאתיים אלף; נסיבות הפגיעה במפגין אינן מאומתות.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/166097/",
       "published_at": "2026-12-22T10:50:07+00:00"
      },
      {
       "source_id": "src_alma",
       "source_root_id": "or_unknown_origin",
       "url": "https://israel-alma.org/hezbollah-demonstration-in-riad-al-solh-square/",
       "published_at": "2026-12-21T12:02:30+00:00"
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
     "id": "NORTH-12221140-02",
     "title": "אזהרות חברי פרלמנט מחיזבאללה לממשלת לבנון על רקע משאית הנשק והמחאות",
     "summary": "חברי סיעת חיזבאללה בפרלמנט הלבנוני, חסן עז א-דין וחסן פדלאללה, הצהירו כי המחאה תימשך ותסלים אם הממשלה לא תחזור בה מהחלטותיה, גינו פוליטיזציה בפרקליטות בעניין משאית הנשק, ודרשו לחקור תקיפת מפגינים.",
     "axis": "לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-22T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-22T10:50:07+00:00",
     "last_update_at": "2026-12-22T11:07:57+00:00",
     "what_is_not_verified": "הטענה בדבר התערבות ישירה של מחלקת המדינה האמריקאית בהנחיות לשר המשפטים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/166112/",
       "published_at": "2026-12-22T11:07:57+00:00"
      },
      {
       "source_id": "src_almanar",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.almanar.com.lb/article/166097/",
       "published_at": "2026-12-22T10:50:07+00:00"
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
     "id": "NORTH-12221140-03",
     "title": "ביקור נשיא צרפת עמנואל מקרון בלבנון וקריאה להקמת כוח רב-לאומי חדש",
     "summary": "נשיא צרפת מקרון ביקר אצל חיילי יוניפיל הצרפתים בלבנון לקראת תחילת נסיגת כוח האו\"ם בסוף דצמבר, הציע להציב כוח רב-לאומי חדש וקרא לישראל לסגת משטחי דרום לבנון.",
     "axis": "לבנון / יחסי חוץ",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T16:13:33+00:00",
     "last_update_at": "2026-12-22T09:25:38+00:00",
     "what_is_not_verified": "מבנה הכוח הרב-לאומי המוצע והסכמת הצדדים לקבלתו אינם מפורטים או מאומתים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_france24",
       "url": "https://www.france24.com/en/emmanuel-macron-visits-french-troops-in-lebanon",
       "published_at": "2026-12-22T09:25:38+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_france24",
       "url": "https://t.me/abualiexpress/135702",
       "published_at": "2026-12-22T09:02:12+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_france24",
       "url": "https://t.me/abualiexpress/135685",
       "published_at": "2026-12-21T19:17:36+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_france24",
       "url": "https://www.france24.com/en/middle-east/20261221-macron-in-lebanon-calls-for-new-international-force-for-southern-lebanon",
       "published_at": "2026-12-21T16:13:33+00:00"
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
     "id": "NORTH-12221140-04",
     "title": "התרעת האו\"ם מפני ואקום ביטחוני בעקבות סיום מנדט יוניפיל בדרום לבנון",
     "summary": "תת-מזכיר האו\"ם למבצעי שלום התריע כי קיים חשש ממשי מוואקום ביטחוני בדרום לבנון עם תום מנדט כוח יוניפיל ונסיגתו ההדרגתית.",
     "axis": "לבנון",
     "claim_type": "assessment",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T20:46:28+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T20:46:28+00:00",
     "last_update_at": "2026-12-21T20:46:28+00:00",
     "what_is_not_verified": "קיומו של מנגנון בינלאומי חלופי מוסכם למניעת ההידרדרות הביטחונית.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/un-official-says-lebanon-needs-international-support-unifil-mandate-set-end",
       "published_at": "2026-12-21T20:46:28+00:00"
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
     "id": "NORTH-12221140-05",
     "title": "הוצאת צווי מעצר ובכירים לשעבר נעצרו בחקירת הפיצוץ בנמל ביירות",
     "summary": "השופט החוקר טארק ביטאר הוציא צווי מעצר חדשים בפרשת הפיצוץ בנמל ביירות משנת 2020, והרשויות עצרו בכירים ביטחוניים וצבאיים לשעבר, בהם מפקד צבא לבנון לשעבר ז'אן קהווג'י.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T09:50:55+00:00",
     "last_update_at": "2026-12-22T09:26:53+00:00",
     "what_is_not_verified": "האם כל שלושים הבכירים שזומנו אכן יתייצבו לחקירה.",
     "is_new_in_window": false,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_france24",
       "url": "https://www.france24.com/en/prominent-arrests-over-2020-beirut-blast",
       "published_at": "2026-12-22T09:26:53+00:00"
      },
      {
       "source_id": "src_bbc",
       "source_root_id": "or_france24",
       "url": "https://www.bbc.co.uk/news/articles/cvlyy8xxzl5po?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-21T17:38:19+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_france24",
       "url": "https://t.me/abualiexpress/135662",
       "published_at": "2026-12-21T14:59:01+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_france24",
       "url": "https://www.france24.com/en/middle-east/20261221-lebanon-arrests-ex-army-chief-three-senior-officials-over-2020-beirut-port-blast",
       "published_at": "2026-12-21T09:50:55+00:00"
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
     "id": "NORTH-12221140-06",
     "title": "פתיחה מחודשת של מעבר הגבול אל-ערידה בין סוריה ללבנון",
     "summary": "מעבר הגבול אל-ערידה שבין סוריה ללבנון נפתח מחדש לתנועה מלאה לאחר ששוקם הגשר על נהר א-נהר אל-כביר שקרס בעקבות שיטפונות, ובכך חזרו כל חמשת המעברים בין המדינות לפעילות.",
     "axis": "סוריה - לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T19:46:34+00:00",
     "last_update_at": "2026-12-21T19:46:34+00:00",
     "what_is_not_verified": "היקף הגידול המדויק בתנועת הסחר מאז הפתיחה המחודשת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/what-the-reopening-of-the-al-arida-border-crossing-means-for-syria-lebanon-travel-and-trade/",
       "published_at": "2026-12-21T19:46:34+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12221140-07",
     "title": "דרישה סורית לנסיגת ישראל מדרום סוריה וחזרה להסכם הפרדת הכוחות",
     "summary": "שר החוץ הסורי קיים פגישה עם שר החוץ של אסטוניה בדמשק, דרש מישראל לחזור להסכם הפרדת הכוחות מ-1974 ולסגת משטחים שכבשה בדרום סוריה, והודיע על פתיחת קונסוליית כבוד אסטונית.",
     "axis": "סוריה / מדיני",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T18:31:17+00:00",
     "last_update_at": "2026-12-21T18:31:17+00:00",
     "what_is_not_verified": "עמדת ישראל הרשמית בנוגע לדרישה זו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/eu-support-economic-ties-lead-syria-estonia-talks/",
       "published_at": "2026-12-21T18:31:17+00:00"
      }
     ],
     "places": [
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      }
     ]
    },
    {
     "id": "NORTH-12221140-08",
     "title": "הצהרת שר החוץ הישראלי על חיזוק הברית עם יוון וקפריסין ברקע איומי טורקיה",
     "summary": "שר החוץ יאיר לפיד נפגש עם מקבילו הקפריסאי, הדגיש את החשיבות של הברית המשולשת עם יוון וקפריסין מול מי שאינם מכבדים גבולות ביבשה ובים, ברמיזה לפעולותיה ומדיניותה של טורקיה.",
     "axis": "ישראל - טורקיה / אזורי",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T21:22:18+00:00",
     "last_update_at": "2026-12-21T21:22:18+00:00",
     "what_is_not_verified": "תגובה רשמית של טורקיה להצהרות אלו.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/new-israel-fm-backs-cyprus-greece-pact-amid-turkey-tension",
       "published_at": "2026-12-21T21:22:18+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12221140-09",
     "title": "האיחוד האירופי הותיר את סוריה ברשימת המדינות בסיכון גבוה",
     "summary": "הנציבות האירופית הודיעה בעדכון תקופתי על השארתה של סוריה ברשימת המדינות בעלות סיכון גבוה להלבנת הון ומימון טרור.",
     "axis": "סוריה / יחסי חוץ",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-07T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T22:31:50+00:00",
     "last_update_at": "2026-12-21T22:31:50+00:00",
     "what_is_not_verified": "השפעת ההחלטה על עסקאות בנקאיות פעילות בזמן אמת.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/eu-keeps-syria-on-its-list-of-high-risk-countries/",
       "published_at": "2026-12-21T22:31:50+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12221140-10",
     "title": "שיקום תחנת שאיבת המים בג'ובר במימון יפני וסיוע יוניסף",
     "summary": "רשות המים של ריף דמשק השלימה עבודות שיקום בתחנת המים בג'ובר, המספקת מי שתייה לערים באזור ע'וטה המזרחית וחלקי דמשק, בסיוע יוניסף ומימון ממשלת יפן.",
     "axis": "סוריה / פנים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T15:51:13+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T15:51:13+00:00",
     "last_update_at": "2026-12-21T15:51:13+00:00",
     "what_is_not_verified": "האם התפוקה הגיעה למקסימום המתוכנן (24,000 מטר מעוקב ליום).",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/12-wells-in-jobar-supply-water-to-nine-towns-east-of-damascus/",
       "published_at": "2026-12-21T15:51:13+00:00"
      }
     ],
     "places": [
      {
       "name": "ג'ובר, סוריה",
       "lat": 33.5278,
       "lon": 36.3342
      },
      {
       "name": "דמשק, סוריה",
       "lat": 33.5131,
       "lon": 36.3096
      }
     ]
    },
    {
     "id": "NORTH-12221140-11",
     "title": "נחיתת משלוח אמצעי לחימה וציוד צבאי בנמלי אשדוד וחיפה",
     "summary": "משרד הביטחון הודיע כי שתי אוניות מטען פרקו מעל 3,700 טונות של חימוש, כלי רכב טקטיים, משאיות וציוד צבאי בנמלי אשדוד וחיפה לתמיכה בצה\"ל.",
     "axis": "ישראל / מערך ביטחוני",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T13:02:59+00:00",
     "last_update_at": "2026-12-21T13:02:59+00:00",
     "what_is_not_verified": "ייעוד החימוש הספציפי בין הגזרות השונות (לבנון, עזה או איראן).",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_walla",
       "source_root_id": "fh_d2685a3108916ca5",
       "url": "https://www.walla.co.il/news/military/383967046",
       "published_at": "2026-12-21T13:02:59+00:00"
      }
     ],
     "places": [
      {
       "name": "חיפה, ישראל",
       "lat": 32.8191,
       "lon": 34.9984
      },
      {
       "name": "אשדוד, ישראל",
       "lat": 31.7977,
       "lon": 34.653
      }
     ]
    }
   ],
   "not_verified": [
    "היקף המשתתפים המדויק בהפגנות חיזבאללה בביירות (קיימים פערים בין עשרות אלפים למאות אלפים)",
    "נסיבות הריגתו או פגיעתו של המפגין באירועי יום ראשון בביירות",
    "טענות חיזבאללה על התערבות ישירה של גורמי ממשל אמריקאים במערכת המשפט הלבנונית",
    "היתכנות ומבנה הכוח הרב-לאומי שצרפת מציעה לפרוס במקום יוניפיל בדרום לבנון"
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
     "value": 3.325,
     "unit": "ILS",
     "change_pct": 0.23,
     "source_id": "src_ecb",
     "as_of": "2026-12-21T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "חיזבאללה",
     "declared": [
      "הגנה על זכות ההתנגדות ונשקה, וביטול החלטות ממשלת לבנון הנוגעות למשאיות הנשק ולהעמדה לדין",
      "דרישה לחקירת הפגיעה במפגינים בביירות ומיצוי הדין עם המעורבים"
     ],
     "inferred": [
      "שימור הלגיטימציה העממית והפוליטית של הארגון בלבנון על רקע ביקורת וריחוק מצידה של תנועת אמל",
      "בלימת ניסיונות ממשלתיים ומשפטיים לצמצם את חופש הפעולה הצבאי שלו"
     ],
     "forecast": [
      "המשך גיוס הרחוב והסלמת הצעדים העממיים בביירות ובבקאע עד לקבלת ערבויות מהרשויות בלבנון"
     ]
    },
    {
     "actor": "סוריה",
     "declared": [
      "דרישה לנסיגת ישראל מהשטחים שכבשה בדרום המדינה וחזרה להסכם הפרדת הכוחות מ-1974",
      "הסרת הסנקציות האירופיות ושיקום היחסים הדיפלומטיים והכלכליים עם מדינות אירופה"
     ],
     "inferred": [
      "מיקוד בשיקום תשתיות פנים וייצוב השלטון לאחר שנות המלחמה",
      "הרחבת ההכרה הבינלאומית והדיפלומטית בממשל לצורך משיכת השקעות וסיוע לשיקום"
     ],
     "forecast": [
      "המשך פעילות דיפלומטית מול האיחוד האירופי וארגונים בינלאומיים לשיקום התשתיות ולדחיקת ישראל מהגבול בדרום"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "חיזוק הבריתות האזוריות עם יוון וקפריסין מול מי שאינם מכבדים גבולות (ברמיזה לטורקיה)"
     ],
     "inferred": [
      "שמירה על חופש פעולה ביטחוני בגזרות הצפוניות והצטיידות נרחבת בחימוש וציוד לחימה",
      "מניעת התבססות צבאית טורקית או שיקומם של כוחות עוינים בסוריה ובלבנון"
     ],
     "forecast": [
      "המשך לחץ צבאי ומודיעיני לאורך הגבולות בצפון לצד מאמצים דיפלומטיים לבלימת השפעתה של טורקיה"
     ]
    },
    {
     "actor": "צרפת",
     "declared": [
      "תמיכה בריבונות לבנון, קריאה לנסיגת כוחות ישראל מדרום המדינה והצבת כוח רב-לאומי במקום יוניפיל"
     ],
     "inferred": [
      "מניעת ואקום ביטחוני בגבול ישראל-לבנון שעלול להוביל להסלמה רחבה לאחר עזיבת כוחות האו\"ם",
      "שימור מעמדה המדיני של צרפת כגורם מתווך ומשפיע בזירה הלבנונית"
     ],
     "forecast": [
      "ניסיונות לגבש קואליציה של מדינות שיתרמו כוחות למשימה חלופית בדרום לבנון בטרם יפוג מנדט יוניפיל"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_alma",
     "url": "https://israel-alma.org/hezbollah-demonstration-in-riad-al-solh-square/",
     "accessed_at": "2026-12-22T11:40:37+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/166097/",
     "accessed_at": "2026-12-22T11:40:37+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/un-official-says-lebanon-needs-international-support-unifil-mandate-set-end",
     "accessed_at": "2026-12-22T11:40:37+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/cvlyy8xxzl5po?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-22T11:40:37+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/12-wells-in-jobar-supply-water-to-nine-towns-east-of-damascus/",
     "accessed_at": "2026-12-22T11:40:37+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261221-lebanon-arrests-ex-army-chief-three-senior-officials-over-2020-beirut-port-blast",
     "accessed_at": "2026-12-22T11:40:37+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/new-israel-fm-backs-cyprus-greece-pact-amid-turkey-tension",
     "accessed_at": "2026-12-22T11:40:37+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135662",
     "accessed_at": "2026-12-22T11:40:37+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383967046",
     "accessed_at": "2026-12-22T11:40:37+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-21T20:16:41+00:00",
  "changes": {
   "NORTH-12221140-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הפגנת ענק של חזבאללה בביירות ועימותים עם כוחות הביטחון",
    "score": 1.0
   },
   "NORTH-12221140-02": {
    "kind": "new"
   },
   "NORTH-12221140-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "ביקור נשיא צרפת מקרון בדרום לבנון וקריאה לכוח רב-לאומי",
    "score": 1.0
   },
   "NORTH-12221140-04": {
    "kind": "new"
   },
   "NORTH-12221140-05": {
    "kind": "new"
   },
   "NORTH-12221140-06": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "פתיחה מחדש של מעבר הגבול אל-ערידה בין סוריה ללבנון",
    "score": 1.0
   },
   "NORTH-12221140-07": {
    "kind": "new"
   },
   "NORTH-12221140-08": {
    "kind": "new"
   },
   "NORTH-12221140-09": {
    "kind": "new"
   },
   "NORTH-12221140-10": {
    "kind": "new"
   },
   "NORTH-12221140-11": {
    "kind": "new"
   }
  }
 }
};
