/* נוצר אוטומטית ע"י tools/ingest_war.py — רק ניתוחים שאושרו. לא לערוך ידנית. */
window.DB = window.DB || {};
window.DB.war_published = {
 "yemen": {
  "draft": "drafts/yemen/2026-12-03T1208__yemen-202612031208.json",
  "analysis": {
   "contract_version": 1,
   "arena": "yemen",
   "generated_at": "2026-12-03T12:08:25+00:00",
   "window": {
    "from": "2026-12-02T12:08:25+00:00",
    "to": "2026-12-03T12:08:25+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "yemen-202612031208"
   },
   "summary": "הלחימה בתימן ובמרחב הסובב אותה מתאפיינת בהסלמה עמוקה, הכוללת שיגורי טילים וכטב\"מים מצד החות'ים לעבר סעודיה ופעילות צבאית עצימה בתוך תימן הגורמת לעקירת מאות אלפים. סעודיה ובעלות בריתה נערכות מול האיומים באמצעות שיתופי פעולה הגנתיים אזוריים ותגבור כוחות, בעוד המתיחות מתרחבת גם למרחב הימי בים האדום ובבאב אל-מנדב.",
   "fronts": [
    {
     "name": "חזית סעודיה-החות'ים",
     "status": "פעילה והסלמה בשיגורים לעבר ריאד"
    },
    {
     "name": "חזית פנים תימן",
     "status": "לחימה קרקעית עצימה ועקירת תושבים נרחבת"
    },
    {
     "name": "הזירה הימית בים האדום ובבאב אל-מנדב",
     "status": "מאבק שליטה ואיומים על נתיבי שיט"
    }
   ],
   "events": [
    {
     "id": "YEMEN-12031208-01",
     "title": "נפילת שברי טיל שיוט חות'י בריאד",
     "summary": "שברי טיל שיוט שיורטו נפלו על מגדל משרדים בריאד וגרמו לפציעתם של ארבעה בני אדם.",
     "axis": "ציר סעודיה-החות'ים",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T00:12:51+00:00",
     "last_update_at": "2026-12-03T07:51:07+00:00",
     "what_is_not_verified": "היקף הנזק המלא והמבנה המדויק שנפגע אינם מאומתים במלואם מעבר לדיווחים הרשמיים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_04700dbd3d8e7c63",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-175",
       "published_at": "2026-12-03T07:51:07+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "fh_cbc04099eb924a49",
       "url": "https://www.theguardian.com/world/2026/dec/03/four-injured-shrapnel-riyadh-office-tower-saudi-houthi-missile",
       "published_at": "2026-12-03T04:22:31+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_6d52b854e64b9102",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/four-injured-debris-intercepted-houthi-missile-falls-riyadh-tower",
       "published_at": "2026-12-03T02:07:49+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "fh_e2288b0d513bdae7",
       "url": "https://www.sabanew.net/viewstory/156998",
       "published_at": "2026-12-03T00:38:30+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "fh_0dd4b4fafe02f6c3",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/debris-intercepted-houthi-missile-falls-over-riyadh-office-tower",
       "published_at": "2026-12-03T00:12:51+00:00"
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
     "id": "YEMEN-12031208-02",
     "title": "פגיעת כטב\"ם חות'י במשפחת עקורים בלחיג'",
     "summary": "פגיעת כטב\"ם חות'י באוהל של משפחה עקורה במחוז לחג' גרמה למותם של ארבעה ילדים ולפציעתם של שישה נוספים.",
     "axis": "ציר תימן המקומי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T23:52:53+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T23:52:53+00:00",
     "last_update_at": "2026-12-03T07:51:07+00:00",
     "what_is_not_verified": "לא צוינו פרטים נוספים מעבר להודעת משרד ההדעות התימני.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_yemeni_ministry_of_information",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/morning-recap-175",
       "published_at": "2026-12-03T07:51:07+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_yemeni_ministry_of_information",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/four-children-killed-houthi-drone-strikes-yemen-displaced-familys-tent",
       "published_at": "2026-12-03T01:13:23+00:00"
      },
      {
       "source_id": "src_saba_aden",
       "source_root_id": "or_yemeni_ministry_of_information",
       "url": "https://www.sabanew.net/viewstory/156997",
       "published_at": "2026-12-02T23:52:53+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12031208-03",
     "title": "הפלת כטב\"ם סיור במחוז צעדה",
     "summary": "החות'ים טענו שהפילו כטב\"ם סיור ישראלי מסוג אורביטר במרחב האווירי של מחוז צעדה.",
     "axis": "הזירה הישראלית",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T15:40:50+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T15:40:50+00:00",
     "last_update_at": "2026-12-02T18:22:28+00:00",
     "what_is_not_verified": "טענת ההפילה והגורם המפעיל של הכטב\"ם לא אומתו בידי גורם ישראלי או חיצוני בלתי תלוי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.newarab.com/news/tankers-attacked-gulf-us-iran-talks-uncertain",
       "published_at": "2026-12-02T18:22:28+00:00"
      },
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/alexmehacarmel/50099",
       "published_at": "2026-12-02T17:39:47+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134642",
       "published_at": "2026-12-02T15:40:50+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "YEMEN-12031208-04",
     "title": "תאונת אימונים בבסיס ימי בסעודיה בה נהרגו קצינים סורים",
     "summary": "מספר קצינים סורים נהרגו ונפצעו בתאונה במהלך תרגיל צבאי בבסיס ימי בסעודיה.",
     "axis": "ציר סעודיה-סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T11:10:47+00:00",
     "last_update_at": "2026-12-03T11:10:47+00:00",
     "what_is_not_verified": "מספר ההרוגים המדויק וסיבת התאונה המדויקת לא פורטו במלואם.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_dffc5801eff0e5be",
       "url": "https://www.newarab.com/news/several-syrian-officers-killed-military-exercise-saudi",
       "published_at": "2026-12-03T11:10:47+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "תפקידם המבצעי המדויק, היקפם ומשך שהותם של כוחות הצבא הפקיסטניים שהגיעו לסעודיה",
    "הפרטים המלאים והמספר המדויק של קצינים סורים שנהרגו בתאונה בסעודיה",
    "הטענה החות'ית בדבר הפלת כטב\"ם ישראלי מסוג אורביטר בשמי צעדה"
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
     "value": 3.2645,
     "unit": "ILS",
     "change_pct": 0.65,
     "source_id": "src_ecb",
     "as_of": "2026-12-02T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "החות'ים (אנצאר אללה)",
     "declared": [
      "תמיכה בפלסטינים והמשך התקיפות נגד ישראל וסעודיה",
      "התנגדות לנוכחות זרה בים האדום ובבאב אל-מנדב"
     ],
     "inferred": [
      "הפעלת לחץ צבאי וכלכלי על סעודיה כדי לשבש את שיתופי הפעולה האזוריים שלה",
      "ביסוס שליטה בנתיבי השיט החיוניים ובשטחים נרחבים בתימן"
     ],
     "forecast": [
      "המשך שיגורי טילים וכטב\"מים לעבר יעדים בסעודיה ובמרחב הימי",
      "הגברת הלחימה הקרקעית בתוך תימן למרות המצוקה ההומניטרית"
     ]
    },
    {
     "actor": "סעודיה",
     "declared": [
      "הגנה על ריבונות ממלכת סעודיה ושלמותה הטריטוריאלית",
      "בניית שיתופי פעולה הגנתיים אזוריים ובינלאומיים"
     ],
     "inferred": [
      "בלימת ההשפעה והאיומים מצד החות'ים על תשתיות הליבה של הממלכה",
      "חיזוק קשרים ביטחוניים עם שותפות כמו פקיסטן ומדינות האזור"
     ],
     "forecast": [
      "הרחבת פריסת הכוחות הזרים והמקומיים בשטח סעודיה לצורכי הגנה",
      "הגנה על נתיבי המסחר והיציבות באזור באב אל-מנדב"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/03/four-injured-shrapnel-riyadh-office-tower-saudi-houthi-missile",
     "accessed_at": "2026-12-03T12:08:25+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/four-children-killed-houthi-drone-strikes-yemen-displaced-familys-tent",
     "accessed_at": "2026-12-03T12:08:25+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/several-syrian-officers-killed-military-exercise-saudi",
     "accessed_at": "2026-12-03T12:08:25+00:00"
    },
    {
     "source_id": "src_saba_aden",
     "url": "https://www.sabanew.net/viewstory/156997",
     "accessed_at": "2026-12-03T12:08:25+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134642",
     "accessed_at": "2026-12-03T12:08:25+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50099",
     "accessed_at": "2026-12-03T12:08:25+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-02T19:02:52+00:00",
  "changes": {
   "YEMEN-12031208-01": {
    "kind": "new"
   },
   "YEMEN-12031208-02": {
    "kind": "new"
   },
   "YEMEN-12031208-03": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "הפלת כטב\"ם ישראלי מעל סעדה",
    "score": 1.0
   },
   "YEMEN-12031208-04": {
    "kind": "new"
   }
  }
 },
 "iran": {
  "draft": "drafts/iran/2026-12-02T2158__iran-202612022158.json",
  "analysis": {
   "contract_version": 1,
   "arena": "iran",
   "generated_at": "2026-12-02T21:58:28+00:00",
   "window": {
    "from": "2026-12-01T21:58:28+00:00",
    "to": "2026-12-02T21:58:28+00:00"
   },
   "model": {
    "name": "gemini-3.8-flash",
    "run_id": "iran-202612022158"
   },
   "summary": "העימות בין איראן לבין ארצות הברית וישראל מתמקד בהסלמה ימית חמורה במצר הורמוז, הכוללת פיצוץ מכליות נפט באמצעות מוקשים ימיים ומצור ימי אמריקאי על ייצוא הנפט האיראני. ארצות הברית מרחיבה את הלחץ הכלכלי באמצעות סנקציות פיננסיות ואינה רואה כרגע צורך בתקיפה צבאית מיידית, בעוד איראן מאיימת להחריב תשתיות נפט ואנרגיה במרחב האזורי כולו. במקביל, המתיחות מקרינה על הזירה הבינלאומית באמצעות פעילות מודיעינית וסיכולי טרור, ועל הזירה הלבנונית שבה גובר הלחץ הפנימי לפירוק חזבאללה מנשקו.",
   "fronts": [
    {
     "name": "מצר הורמוז והמפרץ הפרסי",
     "status": "לחימה בעצימות גבוהה, פגיעה במכליות נפט באמצעות מוקשים ואיומים בהשמדת מתקני אנרגיה אזוריים"
    },
    {
     "name": "המערכה הכלכלית והסנקציות",
     "status": "הידוק המצור הימי האמריקאי והגבלת הגישה של רשתות פיננסיות איראניות למערכת הדולר"
    },
    {
     "name": "הזירה הבינלאומית והחשאית",
     "status": "סיכול רשתות מודיעין וטרור המקושרות לאיראן בבריטניה ובקנדה, לצד התרעות ביטחוניות בישראל"
    },
    {
     "name": "לבנון",
     "status": "מתיחות פנימית סביב פירוק חזבאללה מנשקו והחרמת אמצעי לחימה שהובילה לעימותים בביירות"
    }
   ],
   "events": [
    {
     "id": "IRAN-12022158-01",
     "title": "פגיעה במכליות נפט ממוקשים ימיים במצר הורמוז",
     "summary": "שתי מכליות נפט התפוצצו ועלו באש במצר הורמוז לאחר שפגעו במוקשים ימיים, אחת סמוך לנמל חסב בעומאן והשנייה במזרח המצר, על רקע עימות ימי מתמשך בין ארצות הברית לאיראן.",
     "axis": "מצר הורמוז",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-02T07:07:10+00:00",
     "last_update_at": "2026-12-02T18:38:08+00:00",
     "what_is_not_verified": "זהות המכליות הספציפיות והגורם שהניח בפועל את המוקשים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/rknf00p6yme",
       "published_at": "2026-12-02T18:38:08+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.al-monitor.com/originals/2026/12/oil-breaches-96-hormuz-tensions-unsettle-markets-despite-supply-gains",
       "published_at": "2026-12-02T16:19:06+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.walla.co.il/news/military/383964109",
       "published_at": "2026-12-02T07:07:10+00:00"
      }
     ],
     "places": [
      {
       "name": "חסב, עומאן",
       "lat": 26.1841,
       "lon": 56.247
      },
      {
       "name": "מצר הורמוז",
       "lat": 26.4494,
       "lon": 56.2028
      }
     ]
    },
    {
     "id": "IRAN-12022158-02",
     "title": "הדי פיצוצים בעיר החוף סיריק בדרום איראן",
     "summary": "קולות נפץ נשמעו בעיר החוף סיריק שבמחוז הורמוזגאן בדרום המדינה.",
     "axis": "איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T16:33:40+00:00",
     "last_update_at": "2026-12-02T16:33:40+00:00",
     "what_is_not_verified": "סיבת הפיצוצים, מקורם המדויק ומידת הנזק או הנפגעים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/explosions-heard-southern-iran",
       "published_at": "2026-12-02T16:33:40+00:00"
      }
     ],
     "places": [
      {
       "name": "סיריק, איראן",
       "lat": 26.5177,
       "lon": 57.1018
      }
     ]
    },
    {
     "id": "IRAN-12022158-03",
     "title": "מהלך אמריקאי להטלת סנקציות על סניפי בנק פקיסטני באיחוד האמירויות",
     "summary": "משרד האוצר האמריקאי החל בצעדים לניתוק סניפי הבנק הפקיסטני המאוחד באיחוד האמירויות מגישה לדולר, עקב עיבוד עסקאות של מאות מיליוני דולרים עבור רשתות בנקאות צללים של איראן המשמשות למימון נשק וארגוני שלוחים.",
     "axis": "המערכה הכלכלית והסנקציות",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-02T21:32:30+00:00",
     "last_update_at": "2026-12-02T21:32:30+00:00",
     "what_is_not_verified": "האם ההצעה נכנסה לתוקף סופי ומלא",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "fh_892df27a913536bb",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/us-moves-sanction-one-pakistans-largest-banks-uae-citing-ties-iran",
       "published_at": "2026-12-02T21:32:30+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12022158-04",
     "title": "איומים איראניים בתגובה צבאית ופגיעה בתשתיות אנרגיה אזוריות",
     "summary": "בכירי הצבא ומשרד החוץ באיראן איימו כי ינחיתו מכה מוחצת על יריביהם, יפגעו בתשתיות אנרגיה ובמסופי נפט במרחב האזורי אם יותקפו מתקניהם, וטענו כי המצור הימי האמריקאי מפר את החוק הבינלאומי.",
     "axis": "איראן מול ארצות הברית והאזור",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-02T15:44:53+00:00",
     "last_update_at": "2026-12-02T19:18:15+00:00",
     "what_is_not_verified": "עיתוי ויכולת המימוש של האיומים",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134656",
       "published_at": "2026-12-02T19:18:15+00:00"
      },
      {
       "source_id": "src_maariv",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.maariv.co.il/breaking-news/article-1394767",
       "published_at": "2026-12-02T19:06:49+00:00"
      },
      {
       "source_id": "src_mee",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.middleeasteye.net/live-blog/live-blog-update/irans-military-chief-iran-will-destroy-regional-infrastructure-if-its",
       "published_at": "2026-12-02T17:39:27+00:00"
      },
      {
       "source_id": "src_guardian",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.theguardian.com/world/2026/dec/02/iran-leaders-us-naval-blockade-hormuz-anniversary-protests",
       "published_at": "2026-12-02T16:12:06+00:00"
      },
      {
       "source_id": "src_irna",
       "source_root_id": "or_unknown_origin",
       "url": "https://en.irna.ir/news/86339009/Iran-reserves-right-to-counter-naval-blockade-MP",
       "published_at": "2026-12-02T15:44:53+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12022158-05",
     "title": "עמדת הממשל האמריקאי והמערכת הישראלית בנוגע לתקיפה צבאית באיראן",
     "summary": "שר החוץ של ארצות הברית הצהיר כי הנשיא אינו רואה צורך בפעולה צבאית כרגע הודות ליעילות המערכה הכלכלית, בעוד שבישראל מתנהלים דיונים פוליטיים וביטחוניים בנוגע לתקיפה משותפת מול איראן תוך שמירה על רמת כוננות גבוהה.",
     "axis": "ישראל-ארצות הברית מול איראן",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-02T09:07:22+00:00",
     "last_update_at": "2026-12-02T19:17:25+00:00",
     "what_is_not_verified": "האם התקבלה הכרעה סופית על עיתוי פעולה צבאית עתידית",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.israelhayom.co.il/news/geopolitics/article/21985374",
       "published_at": "2026-12-02T19:17:25+00:00"
      },
      {
       "source_id": "src_ynet",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.ynet.co.il/news/article/sjt3hqay7e",
       "published_at": "2026-12-02T16:31:11+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134611",
       "published_at": "2026-12-02T11:38:27+00:00"
      },
      {
       "source_id": "src_tg_abualiexpress",
       "source_root_id": "or_unknown_origin",
       "url": "https://t.me/abualiexpress/134603",
       "published_at": "2026-12-02T09:07:22+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12022158-06",
     "title": "מעצר חשודים בסיוע למודיעין האיראני ואזהרות מפני פיגועים בחוץ לארץ",
     "summary": "משטרת בריטניה עצרה שני בני אדם בחשד לסיוע למודיעין האיראני, ובמקביל פרסם המטה לביטחון לאומי בישראל אזהרה מפני כוונות של איראן ושלוחיה לפגוע באירועים יהודיים וישראליים בחוץ לארץ לקראת חג החנוכה.",
     "axis": "פעילות חשאית וטרור בינלאומי",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-02T08:23:03+00:00",
     "last_update_at": "2026-12-02T19:04:19+00:00",
     "what_is_not_verified": "פרטי הפעולות שתוכננו על ידי החשודים שנעצרו בבריטניה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_aljazeera",
       "source_root_id": "fh_1ff8b3677a05255f",
       "url": "https://www.aljazeera.com/news/2026/12/2/uk-police-arrest-two-on-suspicion-of-aiding-iranian-intelligence?traffic_source=rss",
       "published_at": "2026-12-02T19:04:19+00:00"
      },
      {
       "source_id": "src_iranintl",
       "source_root_id": "fh_1ff8b3677a05255f",
       "url": "https://www.iranintl.com/en/202612026150",
       "published_at": "2026-12-02T17:45:00+00:00"
      },
      {
       "source_id": "src_walla",
       "source_root_id": "fh_1ff8b3677a05255f",
       "url": "https://www.walla.co.il/news/military/383964127",
       "published_at": "2026-12-02T08:23:03+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "IRAN-12022158-07",
     "title": "הפגנות ועימותים בלבנון בעקבות העברת חומרי נפץ של חזבאללה להליך שיפוטי",
     "summary": "ממשלת לבנון העבירה תפיסת חומרי נפץ של חזבאללה לטיפול גוף שיפוטי מיוחד, מה שהוביל לחסימות כבישים ומחאות של תומכי הארגון סביב ביירות שבהן נהרג חייל לבנוני, על רקע לחצים להתפרקות הארגון מנשקו.",
     "axis": "לבנון ושלוחי איראן",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-01T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-01T23:42:21+00:00",
     "last_update_at": "2026-12-02T11:06:23+00:00",
     "what_is_not_verified": "נסיבות הדריסה המדויקות של החייל הלבנוני",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/video/20261202-lebanon-hezbollah-supporters-take-to-streets-over-arms-court-referral",
       "published_at": "2026-12-02T11:06:23+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.france24.com/en/middle-east/20261201-lebanon-hezbollah-explosives-beirut-protests",
       "published_at": "2026-12-01T23:42:21+00:00"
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
     "id": "IRAN-12022158-08",
     "title": "השתלטות כוח אירופי על מכלית המקושרת לאיראן בים הערבי",
     "summary": "כוח של האיחוד האירופי עלה על סיפונה של מכלית בים הערבי החשודה כחלק מצי הצללים, כאשר נתוני ספנות מצביעים על קשרים ארוכי טווח שלה עם איראן.",
     "axis": "המערכה הימית וההברחות",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T13:50:57+00:00",
     "last_update_at": "2026-12-02T13:50:57+00:00",
     "what_is_not_verified": "המטען שהיה על גבי המכלית בעת ההשתלטות",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_bbc",
       "source_root_id": "or_unknown_origin",
       "url": "https://www.bbc.co.uk/news/articles/ckvg2j1ze5xzo?at_medium=RSS&at_campaign=rss",
       "published_at": "2026-12-02T13:50:57+00:00"
      }
     ],
     "places": [
      {
       "name": "הים הערבי",
       "lat": 20.0,
       "lon": 65.0
      }
     ]
    }
   ],
   "not_verified": [
    "זהות הגורמים שהניחו בפועל את המוקשים הימיים שפגעו במכליות במצר הורמוז",
    "מקור הדי הפיצוצים שנשמעו בעיר סיריק שבדרום איראן",
    "השלמת הליך שלילת הגישה לדולר של סניפי הבנק הפקיסטני באיחוד האמירויות"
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
     "value": 3.2645,
     "unit": "ILS",
     "change_pct": 0.65,
     "source_id": "src_ecb",
     "as_of": "2026-12-02T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "איראן",
     "declared": [
      "שבירת המצור הימי האמריקאי על ייצוא הנפט שלה והגנה על ביטחונה הלאומי",
      "פגיעה מוחצת והשמדת תשתיות אנרגיה ומסופי נפט אזוריים אם יותקפו מתקניה"
     ],
     "inferred": [
      "העלאת מחירי הנפט העולמיים כדי לייצר לחץ בינלאומי על ארצות הברית לסיום המצור והסנקציות",
      "שימור רשתות מימון ורכש חשאיות לתמיכה בכלכלה ובארגוני השלוחים"
     ],
     "forecast": [
      "המשך פגיעה ממוקדת בתנועת כלי שיט במצר הורמוז תוך שימוש במוקשים ואמצעים ימיים נוספים",
      "הגברת האיומים והחיכוך מול מדינות המפרץ המשמשות כבסיס לתשתיות אנרגיה"
     ]
    },
    {
     "actor": "ארצות הברית",
     "declared": [
      "מניעת השגת יכולת גרעינית מאיראן והגנה על העולם החופשי",
      "הפעלת מערכה כלכלית פוגענית שמייתרת בשלב זה צורך במתקפה צבאית ישירה"
     ],
     "inferred": [
      "חניקת עורקי המימון של משמרות המהפכה ושלוחיהם במזרח התיכון",
      "שימור חופש השיט הבינלאומי ושליטה על נתיבי הנפט מבלי להיגרר למלחמה כוללת"
     ],
     "forecast": [
      "הרחבת הסנקציות על מוסדות פיננסיים נוספים המסייעים לרשתות צללים איראניות",
      "המשך אכיפת המצור הימי ופעילות ביטחונית להבטחת המעבר במצר הורמוז"
     ]
    },
    {
     "actor": "ישראל",
     "declared": [
      "הכרח בפעולה ובהסרת האיום האיראני, כולל תמיכה באפשרות של תקיפה משותפת עם ארצות הברית"
     ],
     "inferred": [
      "חתירה להכרעת תשתיות הגרעין והצבא באיראן באמצעות שיתוף פעולה צבאי עם הממשל האמריקאי",
      "החלשת השלוחים של איראן בגבולות, בדגש על פירוק חזבאללה מנשקו בלבנון"
     ],
     "forecast": [
      "שמירה על כוננות צבאית גבוהה לאפשרות של פתיחה במערכה רחבה או מענה לתגובה איראנית",
      "המשך מאמצי סיכול של יוזמות פיגועים נגד יעדים ישראליים ויהודיים ברחבי העולם"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_aljazeera",
     "url": "https://www.aljazeera.com/news/2026/12/2/uk-police-arrest-two-on-suspicion-of-aiding-iranian-intelligence?traffic_source=rss",
     "accessed_at": "2026-12-02T21:58:28+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/oil-breaches-96-hormuz-tensions-unsettle-markets-despite-supply-gains",
     "accessed_at": "2026-12-02T21:58:28+00:00"
    },
    {
     "source_id": "src_bbc",
     "url": "https://www.bbc.co.uk/news/articles/ckvg2j1ze5xzo?at_medium=RSS&at_campaign=rss",
     "accessed_at": "2026-12-02T21:58:28+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261201-lebanon-hezbollah-explosives-beirut-protests",
     "accessed_at": "2026-12-02T21:58:28+00:00"
    },
    {
     "source_id": "src_guardian",
     "url": "https://www.theguardian.com/world/2026/dec/02/iran-leaders-us-naval-blockade-hormuz-anniversary-protests",
     "accessed_at": "2026-12-02T21:58:28+00:00"
    },
    {
     "source_id": "src_iranintl",
     "url": "https://www.iranintl.com/en/202612026150",
     "accessed_at": "2026-12-02T21:58:28+00:00"
    },
    {
     "source_id": "src_irna",
     "url": "https://en.irna.ir/news/86339009/Iran-reserves-right-to-counter-naval-blockade-MP",
     "accessed_at": "2026-12-02T21:58:28+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/geopolitics/article/21985374",
     "accessed_at": "2026-12-02T21:58:28+00:00"
    },
    {
     "source_id": "src_maariv",
     "url": "https://www.maariv.co.il/breaking-news/article-1394767",
     "accessed_at": "2026-12-02T21:58:28+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/irans-military-chief-iran-will-destroy-regional-infrastructure-if-its",
     "accessed_at": "2026-12-02T21:58:28+00:00"
    },
    {
     "source_id": "src_tg_abualiexpress",
     "url": "https://t.me/abualiexpress/134603",
     "accessed_at": "2026-12-02T21:58:28+00:00"
    },
    {
     "source_id": "src_walla",
     "url": "https://www.walla.co.il/news/military/383964127",
     "accessed_at": "2026-12-02T21:58:28+00:00"
    },
    {
     "source_id": "src_ynet",
     "url": "https://www.ynet.co.il/news/article/sjt3hqay7e",
     "accessed_at": "2026-12-02T21:58:28+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-02T00:40:27+00:00",
  "changes": {
   "IRAN-12022158-01": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "פגיעה בעשרות כלי שיט במצר הורמוז",
    "score": 1.0
   },
   "IRAN-12022158-02": {
    "kind": "new"
   },
   "IRAN-12022158-03": {
    "kind": "new"
   },
   "IRAN-12022158-04": {
    "kind": "new"
   },
   "IRAN-12022158-05": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "דיווחים על היערכות ישראלית לתקיפה באיראן ובלימתה על ידי ארה\"ב",
    "score": 0.65
   },
   "IRAN-12022158-06": {
    "kind": "new"
   },
   "IRAN-12022158-07": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "עימותים והפגנות בביירות בעקבות העברת תיק חומרי נפץ לבית משפט",
    "score": 1.0
   },
   "IRAN-12022158-08": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "עצירת מכלית נפט המובילה נפט איראני בים התיכון או הערבי",
    "score": 0.65
   }
  }
 },
 "ukraine": {
  "draft": "drafts/ukraine/2026-12-03T1155__ukraine-202612031155.json",
  "analysis": {
   "contract_version": 1,
   "arena": "ukraine",
   "generated_at": "2026-12-03T11:55:33+00:00",
   "window": {
    "from": "2026-12-02T11:55:33+00:00",
    "to": "2026-12-03T11:55:33+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "ukraine-202612031155"
   },
   "summary": "המלחמה בין רוסיה לאוקראינה נמשכת ביתר שאת עם גלי תקיפות אוויריות כבדות, הכוללות כטב\"מים וטילים המכוונים לעבר קייב ומחוזות נוספים באוקראינה וגורמים לנפגעים ולנזק תשתיות כבד. במקביל, רוסיה מדווחת על יירוט נרחב של כטב\"מים אוקראיניים בשטחה ובאזורים הסמוכים, בעוד שבזירה הדיפלומטית והבינלאומית גוברים הדיונים על עתיד הסיוע, המשא ומתן והפיקוח על המלחמה.",
   "fronts": [
    {
     "name": "חזית קייב ומחוזות אוקראינה",
     "status": "פעילה - תקיפות אוויריות נרחבות ופגיעה באזרחים ותשתיות"
    },
    {
     "name": "חזית האוויר ורוסיה הפנימית",
     "status": "פעילה - יירוטי כטב\"מים ותקיפות הדדיות על מתקנים תעשייתיים"
    }
   ],
   "events": [
    {
     "id": "UKRAINE-12031155-01",
     "title": "מתקפות כטב\"מים וטילים רוסיות בקייב",
     "summary": "מתקפות רוסיות פגעו במבנים שונים בקייב, בהם מרכז קניות, בניין מגורים בבנייה, בניין מגורים בצ'באני, וגרמו לנפגעים בקרב אזרחים.",
     "axis": "רוסיה-אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T08:38:25+00:00",
     "last_update_at": "2026-12-03T11:37:00+00:00",
     "what_is_not_verified": "מספר הנפגעים המדויק והיקף הנזק המלא טרם אומתו לחלוטין מכלל הגורמים.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_79426c0fd67467b9",
       "url": "https://www.ukrinform.net/rubric-ato/4191299-russian-forces-damage-unfinished-25story-building-in-kyivs-shevchenkivskyi-district.html",
       "published_at": "2026-12-03T11:37:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_79426c0fd67467b9",
       "url": "https://kyivindependent.com/russian-attacks-kill-33-injure-124-across-ukraine-over-past-day-after-massive-daytime-attack-hits-kyiv/",
       "published_at": "2026-12-03T11:35:54+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_78e531cfb2edb8cd",
       "url": "https://www.ukrinform.net/rubric-ato/4191292-death-toll-from-russian-attack-on-kyiv-rises-to-five.html",
       "published_at": "2026-12-03T11:15:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_d05935fa9a578191",
       "url": "https://www.ukrinform.net/rubric-ato/4191265-russian-drone-strikes-apartment-block-in-chabany-two-injured.html",
       "published_at": "2026-12-03T10:39:00+00:00"
      },
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "fh_0ec854fb0afcae3a",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/03/8065807/",
       "published_at": "2026-12-03T10:19:00+00:00"
      },
      {
       "source_id": "src_ukrinform",
       "source_root_id": "fh_18ea1f12fa89bc29",
       "url": "https://www.ukrinform.net/rubric-ato/4191247-four-killed-26-injured-in-russian-strikes-on-kyiv.html",
       "published_at": "2026-12-03T09:55:00+00:00"
      },
      {
       "source_id": "src_kyivind",
       "source_root_id": "fh_a4819119cf543f00",
       "url": "https://kyivindependent.com/russia-strikes-shopping-center-in-kyiv-at-least-4-dead-12-injured/",
       "published_at": "2026-12-03T08:39:00+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "fh_79426c0fd67467b9",
       "url": "https://meduza.io/en/news/2026/12/03/russian-strike-hits-kyiv-shopping-center-killing-four-and-injuring-seven",
       "published_at": "2026-12-03T08:38:25+00:00"
      }
     ],
     "places": [
      {
       "name": "קייב, אוקראינה",
       "lat": 50.45,
       "lon": 30.5241
      },
      {
       "name": "צ'באני, אוקראינה",
       "lat": 50.3414,
       "lon": 30.4271
      }
     ]
    },
    {
     "id": "UKRAINE-12031155-02",
     "title": "פגיעה בכנסייה בסומי",
     "summary": "כוחות רוסיים תקפו את העיר אוחטירקה במחוז סומי, וגרמו נזק לכנסיית ההשתנות המקומית.",
     "axis": "רוסיה-אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T10:21:00+00:00",
     "last_update_at": "2026-12-03T10:21:00+00:00",
     "what_is_not_verified": "הערכת נזק מפורטת מעבר לדיווח הכנסייה אינה מאומתת ממקור רשמי ממשלתי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_pravda_ua",
       "source_root_id": "or_father_ihor_on_facebook",
       "url": "https://www.pravda.com.ua/eng/news/2026/12/03/8065809/",
       "published_at": "2026-12-03T10:21:00+00:00"
      }
     ],
     "places": [
      {
       "name": "אוחטירקה, אוקראינה",
       "lat": 50.3115,
       "lon": 34.8869
      }
     ]
    },
    {
     "id": "UKRAINE-12031155-03",
     "title": "יירוט והשמדת רחפנים מעל רוסיה וים אזוב",
     "summary": "הגנה האווירית של רוסיה דיווחה על יירוט והשמדת מאות כטב\"מים אוקראיניים במהלך הלילה באזורים שונים ובים אזוב.",
     "axis": "רוסיה-אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T07:30:48+00:00",
     "last_update_at": "2026-12-03T11:30:31+00:00",
     "what_is_not_verified": "מספרי היירוטים המדויקים מבוססים על דיווחים רשמיים של משרד ההגנה הרוסי בלבד.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tass",
       "source_root_id": "fh_b8fdf966602dc51d",
       "url": "https://tass.com/politics/2228949",
       "published_at": "2026-12-03T11:30:31+00:00"
      },
      {
       "source_id": "src_meduza",
       "source_root_id": "fh_b8fdf966602dc51d",
       "url": "https://meduza.io/en/news/2026/12/03/russia-says-it-downed-more-than-900-ukrainian-drones-across-the-country-overnight-as-officials-in-the-refinery-city-of-nizhnekamsk-report-industrial-damage",
       "published_at": "2026-12-03T07:30:48+00:00"
      }
     ],
     "places": [
      {
       "name": "ניז'נקמסק, רוסיה",
       "lat": 55.6413,
       "lon": 51.816
      },
      {
       "name": "רוסטוב, רוסיה",
       "lat": 47.2223,
       "lon": 39.7199
      }
     ]
    },
    {
     "id": "UKRAINE-12031155-04",
     "title": "תקיפת רחפן על חיילים אוקראינים",
     "summary": "חיילים אוקראינים הותקפו על ידי רחפן בזמן שנתנו טרמפ לאישה מבוגרת.",
     "axis": "רוסיה-אוקראינה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T11:24:40+00:00",
     "last_update_at": "2026-12-03T11:24:40+00:00",
     "what_is_not_verified": "מיקום מדויק ותוצאות התקיפה אינם מפורטים מעבר לתיאור הקצר.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_telegram_channel",
       "url": "https://t.me/alexmehacarmel/50117",
       "published_at": "2026-12-03T11:24:40+00:00"
      }
     ],
     "places": []
    },
    {
     "id": "UKRAINE-12031155-05",
     "title": "הצגת רחפן FPV חדש מבוסס Starlink באוקראינה",
     "summary": "חברה אוקראינית הציגה רחפן FPV חדש המשתמש בתקשורת לוויינית של Starlink.",
     "axis": "רוסיה-אוקראינה",
     "claim_type": "statement",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-02T18:48:03+00:00",
     "last_update_at": "2026-12-02T18:48:03+00:00",
     "what_is_not_verified": "הנתונים והביצועים המפורטים של הרחפן מבוססים על הצהרות היצרנית וטרם אומzten באופן עצמאי.",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_tg_carmel",
       "source_root_id": "or_ptashka_drones",
       "url": "https://t.me/alexmehacarmel/50103",
       "published_at": "2026-12-02T18:48:03+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "טענות משרד ההגנה הרוסי על תוכניות אירופיות לחסום ולספח את קלינינגרד",
    "תמליל שיחה מודלף בין מקרון לראש ממשלת בריטניה על המשך הלחימה עד 2029",
    "נתוני האבדות של הצבא הרוסי כפי שפורסמו על ידי המטכ\"ל האוקראיני"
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
     "value": 1.0856,
     "unit": "USD",
     "change_pct": -0.47,
     "source_id": "src_ecb",
     "as_of": "2026-12-02T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "רוסיה",
     "declared": [
      "להגן על הנכסים הרוסיים ולבלום את האיומים האוקראיניים",
      "לערער את המערך הצבאי והאווירי של אוקראינה"
     ],
     "inferred": [
      "להפעיל לחץ מתמשך על אוכלוסיית קייב באמצעות תקיפות בלתי פוסקות",
      "לשחוק את מערכות ההגנה האווירית של אוקראינה"
     ],
     "forecast": [
      "המשך מתקפות אוויריות נרחבות בתקופת החורף",
      "שמירה על מאמצי התעמולה נגד מעורבות מערבית"
     ]
    },
    {
     "actor": "אוקראינה",
     "declared": [
      "להגן על שטחי המדינה ולהגיב באמצעות תקיפות כטב\"מים על תשתיות ברוסיה",
      "לפתח אמצעי לחימה טכנולוגיים מתקדמים כמו רחפני Starlink"
     ],
     "inferred": [
      "לשמור על רציפות תפקודית למרות נזקים קשים בתשתיות האנרגיה והעירוניות",
      "להמשיך ולדרוש תמיכה צבאית ודיפלומטית רחבה מהמערב"
     ],
     "forecast": [
      "הגברת השימוש ברחפנים מתקדמים לפגיעה ביעדים צבאיים",
      "המשך ניסיונות ליירט מתקפות אוויריות בעזרת סיוע מערבי"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_kyivind",
     "url": "https://kyivindependent.com/russia-strikes-shopping-center-in-kyiv-at-least-4-dead-12-injured/",
     "accessed_at": "2026-12-03T11:55:33+00:00"
    },
    {
     "source_id": "src_meduza",
     "url": "https://meduza.io/en/news/2026/12/03/russia-says-it-downed-more-than-900-ukrainian-drones-across-the-country-overnight-as-officials-in-the-refinery-city-of-nizhnekamsk-report-industrial-damage",
     "accessed_at": "2026-12-03T11:55:33+00:00"
    },
    {
     "source_id": "src_pravda_ua",
     "url": "https://www.pravda.com.ua/eng/news/2026/12/03/8065809/",
     "accessed_at": "2026-12-03T11:55:33+00:00"
    },
    {
     "source_id": "src_tass",
     "url": "https://tass.com/politics/2228949",
     "accessed_at": "2026-12-03T11:55:33+00:00"
    },
    {
     "source_id": "src_tg_carmel",
     "url": "https://t.me/alexmehacarmel/50103",
     "accessed_at": "2026-12-03T11:55:33+00:00"
    },
    {
     "source_id": "src_ukrinform",
     "url": "https://www.ukrinform.net/rubric-ato/4191247-four-killed-26-injured-in-russian-strikes-on-kyiv.html",
     "accessed_at": "2026-12-03T11:55:33+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-02T19:02:03+00:00",
  "changes": {
   "UKRAINE-12031155-01": {
    "kind": "same",
    "from": "verified",
    "to": "verified",
    "prev": "מתקפות כטב\"מים רוסיות בקייב",
    "score": 1.0
   },
   "UKRAINE-12031155-02": {
    "kind": "new"
   },
   "UKRAINE-12031155-03": {
    "kind": "new"
   },
   "UKRAINE-12031155-04": {
    "kind": "new"
   },
   "UKRAINE-12031155-05": {
    "kind": "same",
    "from": "initial",
    "to": "initial",
    "prev": "הצגת רחפן FPV חדש מבוסס סטארלינק באוקראינה",
    "score": 1.0
   }
  }
 },
 "north": {
  "draft": "drafts/north/2026-12-03T1250__north-202612031250.json",
  "analysis": {
   "contract_version": 1,
   "arena": "north",
   "generated_at": "2026-12-03T12:50:41+00:00",
   "window": {
    "from": "2026-12-02T12:50:41+00:00",
    "to": "2026-12-03T12:50:41+00:00"
   },
   "model": {
    "name": "gemini-3.5-flash-lite",
    "run_id": "north-202612031250"
   },
   "summary": "הזירה הצפונית מתאפיינת במתיחות פנים-לבנונית סביב הניסיונות של ממשלת לבנון להעמיד לדין פעילים של חיזבאללה בגין החזקת חומרי נפץ, המלווה בעימותים של תומכי הארגון עם צבא לבנון לצד חילופי אש בגבול ישראל-לבנון. במקביל, מתקיימת התקרבות דיפלומטית בין סוריה לטורקיה עם פתיחת השגרירות הסורית באנקרה, והעמקת קשרים צבאיים בין דמשק לריאד.",
   "fronts": [
    {
     "name": "חזית לבנון-ישראל",
     "status": "פעילה"
    },
    {
     "name": "הזירה הפנים-לבנונית",
     "status": "מתוחה ומתעמתת"
    },
    {
     "name": "ציר סוריה-טורקיה",
     "status": "מתחמם דיפלומטית"
    }
   ],
   "events": [
    {
     "id": "NORTH-12031250-01",
     "title": "עימותים והפגנות בביירות סביב תיק חומרי הנפץ של חיזבאללה",
     "summary": "החלטת ממשלת לבנון להעביר את תיק משאית הנפץ של חיזבאללה לבית המשפט העליון הובילה להפגנות, חסימות כבישים ועימותים בין תומכי חיזבאללה לכוחות צבא לבנון.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-02T21:46:33+00:00",
     "last_update_at": "2026-12-03T12:09:07+00:00",
     "what_is_not_verified": "מספר נפגעים מדויק אינו מאומת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_mee",
       "source_root_id": "or_mee_correspondent",
       "url": "https://www.middleeasteye.net/news/hezbollah-draws-red-line-lebanon-pushes-ahead-explosive-case",
       "published_at": "2026-12-03T12:09:07+00:00"
      },
      {
       "source_id": "src_israelhayom",
       "source_root_id": "or_mee_correspondent",
       "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21989477",
       "published_at": "2026-12-03T10:53:13+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "or_mee_correspondent",
       "url": "https://www.newarab.com/news/tit-tat-strikes-between-saudi-arabia-and-yemens-houthis",
       "published_at": "2026-12-03T07:39:14+00:00"
      },
      {
       "source_id": "src_tg_lelotsenzura",
       "source_root_id": "or_mee_correspondent",
       "url": "https://t.me/lelotsenzura/95199",
       "published_at": "2026-12-02T22:54:20+00:00"
      },
      {
       "source_id": "src_almonitor",
       "source_root_id": "or_mee_correspondent",
       "url": "https://www.al-monitor.com/originals/2026/12/hezbollah-supporters-protest-beirut-second-evening",
       "published_at": "2026-12-02T21:46:33+00:00"
      }
     ],
     "places": [
      {
       "name": "ביירות, לבנון",
       "lat": 33.8892,
       "lon": 35.5026
      },
      {
       "name": "בעבּדא, לבנון",
       "lat": 33.8336,
       "lon": 35.5446
      }
     ]
    },
    {
     "id": "NORTH-12031250-02",
     "title": "תקיפות והפגזות של כוחות צבא ישראל בדרום לבנון",
     "summary": "כוחות צבא ישראל ביצעו ירי ארטילרי, אש מקלעים ותנועת כלי רכב צבאיים במספר מרחבים בדרום לבנון.",
     "axis": "לבנון",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": true,
     "first_reported_at": "2026-12-03T09:57:34+00:00",
     "last_update_at": "2026-12-03T09:57:34+00:00",
     "what_is_not_verified": "היקף הנזק המלא אינו מפורט",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_almanar",
       "source_root_id": "or_al_manar_correspondents",
       "url": "https://english.almanar.com.lb/article/158397/",
       "published_at": "2026-12-03T09:57:34+00:00"
      }
     ],
     "places": [
      {
       "name": "דרום לבנון",
       "lat": 33.2481,
       "lon": 35.5119
      }
     ]
    },
    {
     "id": "NORTH-12031250-03",
     "title": "פתיחת שגרירות סוריה באנקרה",
     "summary": "סוריה פתחה מחדש את שגרירותה בבירת טורקיה לאחר הפסקה של כמעט 15 שנים.",
     "axis": "טורקיה-סוריה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-02T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-02T18:29:00+00:00",
     "last_update_at": "2026-12-03T06:00:36+00:00",
     "what_is_not_verified": "אינו מאומת",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_enabbaladi",
       "source_root_id": "fh_6305d47f3d1f0869",
       "url": "https://english.enabbaladi.net/archives/2026/12/syria-reopens-embassy-in-ankara-after-15-years/",
       "published_at": "2026-12-03T06:00:36+00:00"
      },
      {
       "source_id": "src_dailysabah",
       "source_root_id": "fh_6305d47f3d1f0869",
       "url": "https://www.dailysabah.com/politics/diplomacy/syria-reopens-embassy-in-turkiye-after-14-year-diplomatic-hiatus",
       "published_at": "2026-12-02T18:29:00+00:00"
      }
     ],
     "places": [
      {
       "name": "אנקרה, טורקיה",
       "lat": 39.9208,
       "lon": 32.854
      }
     ]
    },
    {
     "id": "NORTH-12031250-04",
     "title": "תאונת אימונים בבסיס ימי בסעודיה בה מעורבים קצינים סורים",
     "summary": "משרד ההגנה הסורי דיווח כי קצינים סורים נהרגו ונפצעו בתאונה במהלך אימון בבסיס ימי בסעודיה.",
     "axis": "סוריה-סעודיה",
     "claim_type": "incident",
     "lifecycle": "active",
     "occurred_at": "2026-12-03T00:00:00+00:00",
     "is_ongoing": false,
     "first_reported_at": "2026-12-03T03:53:58+00:00",
     "last_update_at": "2026-12-03T11:22:59+00:00",
     "what_is_not_verified": "דיווחים זרים טענו שמדובר בפגיעת טילים ולא בתאונה",
     "is_new_in_window": true,
     "reports": [
      {
       "source_id": "src_anadolu",
       "source_root_id": "fh_dffc5801eff0e5be",
       "url": "https://www.aa.com.tr/en/world/several-syrian-military-officers-killed-others-injured-in-accidental-error-during-training-in-saudi-arabia/4146616",
       "published_at": "2026-12-03T11:22:59+00:00"
      },
      {
       "source_id": "src_newarab",
       "source_root_id": "fh_dffc5801eff0e5be",
       "url": "https://www.newarab.com/news/several-syrian-officers-killed-military-exercise-saudi",
       "published_at": "2026-12-03T11:10:47+00:00"
      },
      {
       "source_id": "src_lbci",
       "source_root_id": "fh_2c08867f7ae95e16",
       "url": "https://www.lbcgroup.tv/news/middleeastnews/970841/several-syrian-officers-killed-in-military-exercise-in-saudi-arabia-sy/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-970841",
       "published_at": "2026-12-03T08:44:23+00:00"
      },
      {
       "source_id": "src_france24",
       "source_root_id": "fh_dffc5801eff0e5be",
       "url": "https://www.france24.com/en/middle-east/20261203-live-saudi-arabia-and-houthi-rebels-accuse-each-other-of-missile-strikes",
       "published_at": "2026-12-03T03:53:58+00:00"
      }
     ],
     "places": []
    }
   ],
   "not_verified": [
    "האם הקצינים הסורים בסעודיה נהרגו בתאונת אימונים או מפגיעה חיצונית",
    "היקף הנזק המדויק מחילופי האש בדרום לבנון",
    "מספר הנפגעים המדויק בעימותים בביירות"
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
     "value": 3.2645,
     "unit": "ILS",
     "change_pct": 0.65,
     "source_id": "src_ecb",
     "as_of": "2026-12-02T15:00:00+00:00"
    }
   ],
   "strategic_goals": [
    {
     "actor": "חיזבאללה",
     "declared": [
      "החזקת אמצעי לחימה לצורך התנגדות לישראל"
     ],
     "inferred": [
      "שימור מעמדו הצבאי והפוליטי בלבנון ומניעת צעדים משפטיים ושלטוניים נגדו"
     ],
     "forecast": [
      "המשך הפעלת לחץ רחוב והתנגדות למוסדות המדינה הלבנונית"
     ]
    },
    {
     "actor": "ממשלת לבנון",
     "declared": [
      "אכיפת החוק והעברת תיקי חומרי נפץ למערכת המשפט"
     ],
     "inferred": [
      "ניסיון להפגין ריבונות ולרסן את כוחו של חיזבאללה בגיבוי חיצוני"
     ],
     "forecast": [
      "המשך עימות מול חיזבאללה סביב צעדי אכיפה"
     ]
    },
    {
     "actor": "סוריה",
     "declared": [
      "שיקום קשרים דיפלומטיים ושיתוף פעולה אזורי"
     ],
     "inferred": [
      "חיזוק לגיטימציה אזורית מול טורקיה ומדינות המפרץ לאחר חילופי השלטון"
     ],
     "forecast": [
      "העמקת הקשרים הדיפלומטיים והצבאיים עם טורקיה וסעודיה"
     ]
    }
   ],
   "sources_cited": [
    {
     "source_id": "src_almanar",
     "url": "https://english.almanar.com.lb/article/158397/",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_almonitor",
     "url": "https://www.al-monitor.com/originals/2026/12/hezbollah-supporters-protest-beirut-second-evening",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_anadolu",
     "url": "https://www.aa.com.tr/en/world/several-syrian-military-officers-killed-others-injured-in-accidental-error-during-training-in-saudi-arabia/4146616",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_dailysabah",
     "url": "https://www.dailysabah.com/politics/diplomacy/syria-reopens-embassy-in-turkiye-after-14-year-diplomatic-hiatus",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_enabbaladi",
     "url": "https://english.enabbaladi.net/archives/2026/12/syria-reopens-embassy-in-ankara-after-15-years/",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_france24",
     "url": "https://www.france24.com/en/middle-east/20261203-live-saudi-arabia-and-houthi-rebels-accuse-each-other-of-missile-strikes",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_israelhayom",
     "url": "https://www.israelhayom.co.il/news/world-news/middle-east/article/21989477",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_lbci",
     "url": "https://www.lbcgroup.tv/news/middleeastnews/970841/several-syrian-officers-killed-in-military-exercise-in-saudi-arabia-sy/en?src=rss&utm_campaign=rss&utm_source=Rss-articles&utm_term=Rss&utm_medium=Rss-970841",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_mee",
     "url": "https://www.middleeasteye.net/news/hezbollah-draws-red-line-lebanon-pushes-ahead-explosive-case",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_newarab",
     "url": "https://www.newarab.com/news/several-syrian-officers-killed-military-exercise-saudi",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    },
    {
     "source_id": "src_tg_lelotsenzura",
     "url": "https://t.me/lelotsenzura/95199",
     "accessed_at": "2026-12-03T12:50:41+00:00"
    }
   ]
  },
  "auto": true,
  "previous_generated_at": "2026-12-02T19:04:04+00:00",
  "changes": {
   "NORTH-12031250-01": {
    "kind": "same",
    "from": "shared_root",
    "to": "shared_root",
    "prev": "התפרעויות וחסימות כבישים של תומכי חיזבאללה בביירות",
    "score": 0.817
   },
   "NORTH-12031250-02": {
    "kind": "possible",
    "prev": "ירי ארטילרי ישראלי בדרום לבנון",
    "score": 0.467
   },
   "NORTH-12031250-03": {
    "kind": "same",
    "from": "initial",
    "to": "shared_root",
    "prev": "פתיחת שגרירות סוריה בטורקיה",
    "score": 1.0
   },
   "NORTH-12031250-04": {
    "kind": "new"
   }
  }
 }
};
