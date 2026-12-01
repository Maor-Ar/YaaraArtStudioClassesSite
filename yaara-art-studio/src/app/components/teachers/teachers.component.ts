import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Teacher {
  id: string;
  name: string;
  imageUrl: string;
  bio: string;
  role?: string;
}

@Component({
  selector: 'app-teachers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './teachers.component.html',
  styleUrl: './teachers.component.scss',
})
export class TeachersComponent {
  private readonly collapsedHeightPx = 115;

  expandedIds = new Set<string>();

  readonly teachers: Teacher[] = [
    {
      id: 'yaara',
      name: 'יערה בודה',
      imageUrl: 'assets/images/Yaara.jpeg',
      role: 'מייסדת הסטודיו',
      bio: 'האהבה שלי לאמנות התחילה במקרה כשהתנסיתי בציור בסטודיו פרטי שעם הזמן נהיה המקום שלימד אותי הכי הרבה. רכשתי יסודות חזקים ובכלל את האהבה שלי לציור. בהמשך העמקתי את הידע שלי דרך קורסים בבצלאל והתנסויות מגוונות בעולם האמנות. לאורך השנים עסקתי בפרויקטים שונים, ביניהם ציורי חופות וציור באירועים, קריקטורות, יצירת סקיצות לקעקועים, ציורים בהזמנה אישית והשתתפות בתערוכות. כל אחד מהתחומים הללו אפשר לי לפגוש אנשים דרך האומנות ולגלות עד כמה יצירה מדויקת משפיעה על אנשים. את הסטודיו הקמתי מתוך רצון ליצור מקום שמאפשר לכל אדם לפתח את הצד הזה שלו. למצוא תחביב חדש, או להמשיך להתפתח גם אחרי הבסיס ברמה גבוהה. ובעיקר למצוא את המקום שיעשה לכם שקט בלב.',
    },
    {
      id: 'shira',
      name: 'שירה אלן',
      imageUrl: 'assets/images/shira.jpeg',
      role: 'מלמדת צבעי מים, אקריליק ושמן • מורה לילדים',
      bio: 'אני מציירת ויוצרת מאז שאני זוכרת את עצמי, והאומנות תמיד הייתה חלק משמעותי מהחיים שלי. לאורך השנים התנסיתי במגוון רחב של תחומים וטכניקות, מתוך סקרנות, אהבה ליצירה ורצון מתמיד ללמוד ולהתפתח. למדתי במגמת עיצוב תעשייתי ובהמשך השלמתי תואר ראשון בהוראת אומנויות העיצוב. במהלך הלימודים נחשפתי לעולמות יצירה רבים ולעבודה עם חומרים, מדיומים וטכניקות מגוונות, מה שהעניק לי הסתכלות רחבה על אומנות ועל תהליכי יצירה. אני מאמינה שהדרך הטובה ביותר ללמוד היא דרך העשייה עצמה. לכן בשיעורים שלי אני שמה דגש על התנסות ותרגול מתמיד, מתוך הבנה שהביטחון והמיומנות נבנים תוך כדי עבודה. חשוב לי ליצור מרחב נעים ומעודד שבו אפשר ללמוד, להתנסות, לטעות, להשתפר ובעיקר ליהנות מהתהליך.',
    },
    {
      id: 'amit',
      name: 'עמית עידה',
      imageUrl: 'assets/images/ArtTeacher_Amit.jpeg',
      role: 'מורה לשמן, אקריליק ורישום',
      bio: 'אני בוגרת לימודים מלאים של שלוש שנים ב-Florence Academy שבאיטליה, שם רכשתי ידע מקצועי ומעמיק במגוון טכניקות ציור ורישום. אני מתמחה בצבעי שמן ואקריליק, לצד רישום בעיפרון ובפחם. אני מאמינה שציור ולמידה הם תהליך מתמשך, ושכל אתגר הוא הזדמנות לגלות משהו חדש ולהשתפר. בשיעורים שלי חשוב לי להעניק הכוונה מקצועית ומדויקת, לזהות מה כל אחד ואחת צריכים כדי להתקדם, ולתת את הטיפ הקטן שיכול לשנות את כל ההבנה ואת התוצאה. אני אוהבת לגשת לאתגרים בכיף, ולעזור לכל תלמיד ותלמידה ליהנות מהדרך ולגלות עד לאן הם יכולים להגיע.',
    },
    {
      id: 'may',
      name: 'מאי קסטלר',
      imageUrl: 'assets/images/ArtTeacher_May.jpeg',
      role: 'מורה לילדים',
      bio: 'אני בוגרת לימודי אמנות פלסטית במכון לאמנויות תל חי, ובעלת ניסיון בהדרכת ילדים וקבוצות בסדנאות יצירה ובמוזיאונים. אני מאוד אוהבת לעבוד עם ילדים, להכיר כל אחד ואחת מהם ולמצוא את הדרך הנכונה להגיע אליהם ולעזור להם להתפתח. בשיעורים שלי חשוב לי ליצור סביבה נעימה, סבלנית ומעודדת, שבה כל ילד יכול להרגיש בנוח להתנסות, להביע את עצמו ולגלות את היכולות שלו. אני אוהבת במיוחד ללוות ילדים לאורך תהליך ולראות איך הם צוברים ביטחון.',
    },
  ];

  isExpanded(id: string): boolean {
    return this.expandedIds.has(id);
  }

  toggleExpand(id: string, clipEl: HTMLElement): void {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (this.expandedIds.has(id)) {
      this.collapseBio(id, clipEl, prefersReduced);
    } else {
      this.expandBio(id, clipEl, prefersReduced);
    }
  }

  trackById(_: number, teacher: Teacher): string {
    return teacher.id;
  }

  private expandBio(id: string, clipEl: HTMLElement, reducedMotion: boolean): void {
    // Measure unrestricted content height (clipped scrollHeight can be wrong)
    clipEl.style.height = 'auto';
    const fullHeight = clipEl.scrollHeight;
    clipEl.style.height = `${this.collapsedHeightPx}px`;

    this.expandedIds = new Set(this.expandedIds).add(id);

    if (reducedMotion) {
      clipEl.style.height = 'auto';
      return;
    }

    // Force reflow so the browser registers the collapsed start value
    void clipEl.offsetHeight;
    clipEl.style.height = `${fullHeight}px`;

    const onEnd = (event: TransitionEvent): void => {
      if (event.propertyName !== 'height') {
        return;
      }
      clipEl.style.height = 'auto';
      clipEl.removeEventListener('transitionend', onEnd);
    };
    clipEl.addEventListener('transitionend', onEnd);
  }

  private collapseBio(id: string, clipEl: HTMLElement, reducedMotion: boolean): void {
    if (reducedMotion) {
      this.expandedIds = new Set([...this.expandedIds].filter((x) => x !== id));
      clipEl.style.height = `${this.collapsedHeightPx}px`;
      return;
    }

    // From auto/full → explicit px, then down to collapsed
    clipEl.style.height = `${clipEl.scrollHeight}px`;
    void clipEl.offsetHeight;
    clipEl.style.height = `${this.collapsedHeightPx}px`;

    const onEnd = (event: TransitionEvent): void => {
      if (event.propertyName !== 'height') {
        return;
      }
      this.expandedIds = new Set([...this.expandedIds].filter((x) => x !== id));
      clipEl.removeEventListener('transitionend', onEnd);
    };
    clipEl.addEventListener('transitionend', onEnd);
  }
}
