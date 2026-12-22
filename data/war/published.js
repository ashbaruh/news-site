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
  "draft": "drafts/north/2026-12-21T2016__north-202612212016.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-21T20:16:41+00:00",
   "window": {
    "from": "2026-12-20T20:16:41+00:00",
    "to": "2026-12-21T20:16:41+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "north-202612212016"
   },
   "summary": "הגזרה הצפונית מתאפיינת במתיחות פוליטית וביטחונית גוברת סביב הניסיונות לפרק את חזבאללה מנשקו בלבנון וסיום מנדט יוניפיל, לצד התעצמות מחודשת של פעילי הארגון בשטח. במקביל, ישראל מתמודדת עם תקרית ירי קטלנית לעבר כוחות אונדוף בסוריה ודורשת להעתיק את הפיקוח הבינלאומי לגבול סוריה-לבנון כדי למנוע הברחות נשק. בסוריה נמשכים מאמצי השיקום האזרחיים והסדרת המעברים מול לבנון, לצד חיכוכי כוח מקומיים בדרום המדינה.",
   "fronts": [
    {
     "name": "דרום לבנון וגבול ישראל-לבנון",
     "status": "מתיחות צבאית, היערכות לנסיגת כוחות יוניפיל וקריאות להצבת כוח רב-לאומי חלופי מול נוכחות צהל וניסיונות שיקום של חזבאללה"
    },
    {
     "name": "הזירה הפנים-לבנונית (ביירות)",
     "status": "הסלמה פוליטית חריפה ומחאות המונים של חזבאללה נגד ניסיונות הממשלה להביא לפירוקו מנשקו"
    },
    {
     "name": "גבול לבנון-סוריה",
     "status": "פתיחה מחודשת של מעברי גבול לתנועה אזרחית ומסחרית מול חשש ודרישות ישראליות לפיקוח בינלאומי נגד הברחות נשק"
    },
    {
     "name": "דרום סוריה ורמת הגולן",
     "status": "אי-שקט ביטחוני בעקבות פגיעת צהל באנשי אונדוף וחיכוכים חמושים פנימיים בין פלגים מקומיים בא-סווידא"
    }
   ],
   "events": [
    {
     "id": "NORTH-12212016-01",
     "title": "הפגנת ענק של חזבאללה בביירות ועימותים עם כוחות הביטחון",
     "summary": "מאות אלפי תומכי חזבאללה הפגינו במרכז ביירות נגד דרישת הממשלה לפירוק הארגון מנשקו, בהובלת נאום של נעים קאסם שהצהיר כי למחאה אין גבולות. במהלך האירועים נורה למוות מפגין אחד בעימותים עם כוחות הביטחון.",
     "axis": "הזירה הפנים-לבנונית (ביירות)",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-21T02:00:16+00:00",
     "last_update_at": "2026-12-21T15:40:56+00:00",
     "what_is_not_verified": "מספר המשתתפים המדויק בהפגנה וזהות הגורם שירה למוות במפגין אינם מאומתים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "fh_971c3daa65d24375",
       "url": "https://english.almanar.com.lb/article/165862/",
       "published_at": "2026-12-21T15:40:56+00:00"
      },
      {
       "source_id": "src_alma",
       "source_root_id": "fh_971c3daa65d24375",
       "url": "https://israel-alma.org/hezbollah-demonstration-in-riad-al-solh-square/",
       "published_at": "2026-12-21T12:02:30+00:00"
      },
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_971c3daa65d24375",
       "url": "https://www.aljazeera.com/features/2026/12/21/thousands-rally-one-killed-hezbollah-protests-in-lebanon-raise-alarm?traffic_source=rss",
       "published_at": "2026-12-21T11:59:08+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_971c3daa65d24375",
       "url": "https://www.theguardian.com/world/2026/dec/21/beirut-anti-government-protest-hezbollah-lebanon",
       "published_at": "2026-12-21T02:00:16+00:00"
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
     "id": "NORTH-12212016-02",
     "title": "ביקור נשיא צרפת מקרון בדרום לבנון וקריאה לכוח רב-לאומי",
     "summary": "נשיא צרפת עמנואל מקרון הגיע לביקור בבסיס יוניפיל בדרום לבנון, הודיע על תחילת נסיגתו ההדרגתית של הכוח בסוף החודש וקרא להצבת כוח רב-לאומי חדש במקביל לנסיגת כוחות צהל מהאזור.",
     "axis": "דרום לבנון וגבול ישראל-לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T13:03:41+00:00",
     "last_update_at": "2026-12-21T19:17:36+00:00",
     "what_is_not_verified": "מבנה הכוח הרב-לאומי המוצע ומסגרת הזמנים המלאה לנסיגה אינם מאומתים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135685",
       "published_at": "2026-12-21T19:17:36+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/macron-lebanon-celebrate-christmas-french-peacekeepers",
       "published_at": "2026-12-21T17:30:15+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/macron-lebanon-calls-new-international-force-southern-lebanon",
       "published_at": "2026-12-21T16:30:22+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135654",
       "published_at": "2026-12-21T13:03:41+00:00"
      }
     ],
     "places": [
      {
       "name": "דיר כיפא, לבנון",
       "lat": 33.2533,
       "lon": 35.4007
      },
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      }
     ]
    },
    {
     "id": "NORTH-12212016-03",
     "title": "דרישת שר הביטחון הישראלי לפריסת כוח בינלאומי בגבול סוריה-לבנון",
     "summary": "שר הביטחון אביגדור ליברמן הצהיר כי ישראל מתנגדת להצבת כוח בינלאומי חדש בדרום לבנון ומגדירה את יוניפיל כמשתף פעולה עם חזבאללה, ודרש כי כוח כזה יתפרס לאורך גבול סוריה-לבנון כדי לסכל הברחות נשק.",
     "axis": "גבול לבנון-סוריה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T12:47:52+00:00",
     "last_update_at": "2026-12-21T12:47:52+00:00",
     "what_is_not_verified": "קיומה של תוכנית רשמית מוסכמת להצבת כוח בינלאומי לאורך גבול סוריה-לבנון אינו מאומת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/135653",
       "published_at": "2026-12-21T12:47:52+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12212016-04",
     "title": "פתיחה מחדש של מעבר הגבול אל-ערידה בין סוריה ללבנון",
     "summary": "מעבר הגבול אל-ערידה חזר לפעילות מלאה לאחר שיקום גשר הגבול והמתקנים שניזוקו משיטפונות, ובכך הושלמה הפעלתם מחדש של כל חמשת מעברי הגבול בין המדינות לטובת תנועת אזרחים ומסחר.",
     "axis": "גבול לבנון-סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T19:46:34+00:00",
     "last_update_at": "2026-12-21T19:46:34+00:00",
     "what_is_not_verified": "היקף תנועת הסחורות המעשית והשפעתה על הברחות לא אומתו",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "fh_ee014a7b30faade9",
       "url": "https://english.enabbaladi.net/archives/2026/12/what-the-reopening-of-the-al-arida-border-crossing-means-for-syria-lebanon-travel-and-trade/",
       "published_at": "2026-12-21T19:46:34+00:00"
      }
     ],
     "places": [
      {
       "name": "אל-ערידה, סוריה",
       "lat": 34.9626,
       "lon": 37.3551
      }
     ]
    },
    {
     "id": "NORTH-12212016-05",
     "title": "הכרה ישראלית בירי שוגג שהרג ארבעה חיילי אונדוף בסוריה",
     "summary": "האו\"ם פרסם את שמותיהם של ארבעה חיילים נפאלים מכוח אונדוף שנהרגו מפגז ארטילרי שירה צהל בשוגג לעבר מוצב בסוריה. הנהגת ישראל נפגשה עם שר החוץ של נפאל וקיבלה אחריות רשמית על המקרה.",
     "axis": "דרום סוריה ורמת הגולן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T17:48:47+00:00",
     "last_update_at": "2026-12-21T17:48:47+00:00",
     "what_is_not_verified": "ממצאי תחקיר צהל המלא לגבי נסיבות הירי אינם מפורטים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/rjiha0ubme",
       "published_at": "2026-12-21T17:48:47+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "NORTH-12212016-06",
     "title": "עימותים חמושים בין פלגים מקומיים בעיר א-סווידא",
     "summary": "קרבות ירי פרצו במרכז העיר א-סווידא בין גורמים חמושים המשתייכים למשמר הלאומי לבין מנגנון הביטחון המקומי, שניהם מזוהים עם ההנהגה הדרוזית של השייח חיכמת אל-הגרי, על רקע סכסוך מקומי.",
     "axis": "דרום סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-21T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-21T15:20:23+00:00",
     "last_update_at": "2026-12-21T15:20:23+00:00",
     "what_is_not_verified": "מידת הנזק המדויקת והטענות בדבר סחר בשבויים והברחות אינן מאומתות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "or_unknown_origin",
       "url": "https://english.enabbaladi.net/archives/2026/12/suwayda-armed-clashes-between-local-groups-tied-to-al-hijri/",
       "published_at": "2026-12-21T15:20:23+00:00"
      }
     ],
     "places": [
      {
       "name": "א-סווידא, סוריה",
       "lat": 32.7094,
       "lon": 36.5687
      }
     ]
    },
    {
     "id": "NORTH-12212016-07",
     "title": "הצהרת מזכל חזבאללה על היקף נפגעי הארגון בשנתיים האחרונות",
     "summary": "מזכל חזבאללה נעים קאסם מסר כי אבדות הארגון בשנתיים האחרונות עומדות על כעשרת אלפים הרוגים ושלושים אלף פצועים, ללא חישוב שבויים.",
     "axis": "דרום לבנון וגבול ישראל-לבנון",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-20T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-20T23:37:50+00:00",
     "last_update_at": "2026-12-20T23:37:50+00:00",
     "what_is_not_verified": "אימות עצמאי של מניין הנפגעים וההרוגים שציין קאסם",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50623",
       "published_at": "2026-12-20T23:37:50+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "מספר המשתתפים המדויק בהפגנת חזבאללה בביירות",
    "זהות היורים שגרמו למותו של המפגין בביירות",
    "נתוני הנפגעים של חזבאללה שנמסרו על ידי נעים קאסם",
    "ההיתכנות המדינית להצבת כוח רב-לאומי בגבול סוריה-לבנון במקום בדרום המדינה"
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
     "actor": "ישראל",
     "declared": [
      "הכרעה וסגירת חזיתות הלחימה",
      "דרישה לפריסת כל כוח בינלאומי חדש לאורך גבול סוריה-לבנון למניעת הברחות ולא בדרום לבנון",
      "נטילת אחריות ותחקור פגיעת השוגג בכוח אונדוף בסוריה"
     ],
     "inferred": [
      "שאיפה לשמר חופש פעולה מבצעי בדרום לבנון ללא מגבלות כוח בינלאומי",
      "חסימת צירי האספקה של חזבאללה מסוריה"
     ],
     "forecast": [
      "המשך פעולות ממוקדות לסיכול התבססות חזבאללה והתנגדות להסדרי ביטחון בינלאומיים המגבילים את צהל בדרום לבנון"
     ]
    },
    {
     "actor": "חזבאללה",
     "declared": [
      "שמירה על מאגר הנשק והתנגדות מוחלטת לכל מהלך לפירוק מנשק",
      "הפלת תוכניות הממשלה הלבנונית הפועלת בחסות אמריקאית",
      "המשך המחאות ללא גבולות עד שינוי המשוואה הפוליטית"
     ],
     "inferred": [
      "הפגנת עוצמה ברחוב כדי להרתיע את צבא לבנון והממשלה מעימות צבאי ישיר",
      "שיקום יכולות צבאיות ותשתיות שנפגעו במלחמה"
     ],
     "forecast": [
      "החרפת העימות הפוליטי וההפגנות בביירות למניעת יישום הסכמי פירוק הנשק"
     ]
    },
    {
     "actor": "צרפת",
     "declared": [
      "הצבת כוח רב-לאומי חדש בלבנון לאחר סיום משימת יוניפיל",
      "דרישה לנסיגת ישראל מדרום לבנון כדי להבטיח ביטחון בר-קיימא",
      "תמיכה בריבונות לבנון ובעם הלבנוני"
     ],
     "inferred": [
      "שימור מעמדה והשפעתה הדיפלומטית והצבאית בלבנון",
      "מניעת ואקום ביטחוני עם יציאת כוחות יוניפיל"
     ],
     "forecast": [
      "קידום יוזמה דיפלומטית במועצת הביטחון או במתכונת בינלאומית להקמת כוח משימה מחליף"
     ]
    },
    {
     "actor": "סוריה",
     "declared": [
      "דרישה מישראל לחזור להסכם הפרדת הכוחות מ-1974 ולסגת משטחים שנתפסו",
      "הסרת שארית הסנקציות של האיחוד האירופי וחידוש יחסים דיפלומטיים",
      "פתיחת מעברי הגבול עם לבנון להקלת תנועה ומסחר ושיקום תשתיות המדינה"
     ],
     "inferred": [
      "השבת הריבונות והלגיטימציה הבינלאומית באמצעות הידוק קשרים עם אירופה",
      "ייצוב הכלכלה והשליטה במעברים האסטרטגיים"
     ],
     "forecast": [
      "המשך צעדים הדרגתיים לפתיחת ערוצים דיפלומטיים מול אירופה תוך הימנעות מחיכוך ישיר עם ישראל"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/features/2026/12/21/thousands-rally-one-killed-hezbollah-protests-in-lebanon-raise-alarm?traffic_source=rss",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    },
    {
     "source_id": "src_alma",
     "url": "https://israel-alma.org/hezbollah-demonstration-in-riad-al-solh-square/",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    },
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/165862/",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/macron-lebanon-calls-new-international-force-southern-lebanon",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/suwayda-armed-clashes-between-local-groups-tied-to-al-hijri/",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/21/beirut-anti-government-protest-hezbollah-lebanon",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/macron-lebanon-celebrate-christmas-french-peacekeepers",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/135653",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50623",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/rjiha0ubme",
     "accessed_at": "2026-12-21T20:16:41+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-21T06:25:35+00:00",
  "changes": {
   "NORTH-12212016-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הפגנת ענק של תומכי חיזבאללה בביירות ואירוע ירי קטלני",
    "score": 1.0
   },
   "NORTH-12212016-02": {
    "kind": "possible",
    "prev": "פעילות צבאית והמשך שהיית כוחות צה\"ל בדרום לבנון",
    "score": 0.467
   },
   "NORTH-12212016-03": {
    "kind": "new"
   },
   "NORTH-12212016-04": {
    "kind": "possible",
    "prev": "היערכות לפגישת מנהיגי ארה\"ב וישראל בנושאי סוריה ולבנון",
    "score": 0.467
   },
   "NORTH-12212016-05": {
    "kind": "possible",
    "prev": "ביקור שר החוץ של נפאל בבסיס כוח האו\"ם בסוריה בעקבות תקיפה ישראלית",
    "score": 0.467
   },
   "NORTH-12212016-06": {
    "kind": "new"
   },
   "NORTH-12212016-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "initial",
    "prev": "הצהרת מנהיג חיזבאללה על היקף נפגעיו במערכה מול ישראל",
    "score": 1.0
   }
  }
 }
};
