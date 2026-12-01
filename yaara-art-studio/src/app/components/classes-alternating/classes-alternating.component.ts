import { Component, Input, OnInit, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface ScheduleRow {
  label: string;
  times: string[];
}

interface ArtClass {
  title: string;
  description: string;
  schedules?: ScheduleRow[];
  ctaText?: string;
  ctaLink?: string;
  imageUrl: string;
  category: 'adult' | 'child';
}

@Component({
  selector: 'app-classes-alternating',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './classes-alternating.component.html',
  styleUrl: './classes-alternating.component.scss'
})
export class ClassesAlternatingComponent implements OnInit, OnChanges {
  @Input() viewMode: 'adult' | 'child' | 'both' = 'both';
  
  classes: ArtClass[] = [
    {
      title: 'רישום',
      description: 'שיעור זה מתאים גם למתחילים ומתעסק בשיפור ודיוק טכניקת הרישום, שהיא הבסיס החזק ביותר גם לכל שאר התחומים. נלמד איך להגיע לריאליזם ברמה גבוהה, גם מהתבוננות וגם מתמונה, בעזרת עפרונות ופחם.',
      schedules: [
        { label: 'ימי ראשון', times: ['18:00-19:30', '19:30-21:00'] }
      ],
      imageUrl: 'https://github.com/user-attachments/assets/2b623d39-9c60-4f8f-b36c-00d253f4c89a',
      category: 'adult'
    },
    {
      title: 'צבעי מים',
      description: 'נכיר את החומר המיוחד והעבודה הנכונה עם המים. שיעור עם המון טכניקה אבל גם המון רוגע וכיף.',
      schedules: [
        { label: 'ימי שני', times: ['18:00-19:30', '19:30-21:00'] }
      ],
      imageUrl: 'assets/images/botanicsAndSineries.jpeg',
      category: 'adult'
    },
    {
      title: 'צבע קלאסי',
      description: 'בשיעורים אלה נתרגל עבודה בצבעים אקריליק ושמן על מגוון האופציות- ריאליזם, פורטרטים, נופים, חיות או טבע דומם. כל מה שמעניין אתכם.',
      schedules: [
        { label: 'ימי שלישי', times: ['10:30-12:00', '12:00-13:30', '18:00-19:30', '19:30-21:00'] },
        { label: 'ימי חמישי', times: ['18:00-19:30', '19:30-21:00'] }
      ],
      imageUrl: 'https://github.com/user-attachments/assets/688c4461-63c8-4485-ac54-133e08bb5ffc',
      category: 'adult'
    },
    {
      title: 'מתקדמים',
      description: 'שיעורי צבע (אקריליק או שמן) שמתאימים למי שאוהב סגנונות ציור מיוחדים או שהיה רוצה לחקור סגנונות חדשים. מתאים לעבודה על טכניקות מורכבות או להתנסות באתגרי ציור מיוחדים.',
      schedules: [
        { label: 'ימי רביעי', times: ['18:00-19:30', '19:30-21:00'] }
      ],
      imageUrl: 'https://github.com/user-attachments/assets/a7b893c4-365f-4585-9e73-dc89882cbe60',
      category: 'adult'
    },
    {
      title: 'מתחילים',
      description: 'עבור מתחילים יש לנו קורס ממוקד שמתחיל פעם בכמה חודשים, שלומדים בו בצורה מסודרת את כל הבסיס הנדרש על מנת להרגיש בנוח עם ציור עצמאי!',
      ctaText: 'לפרטים על הקורס לחצו כאן',
      ctaLink: '/BegginerArtistWorkshop',
      imageUrl: 'assets/images/workshop/ArtistHand.jpg',
      category: 'adult'
    },
    {
      title: 'ילדים',
      description: 'בשיעורים האלה נשים דגש על עידוד הביטחון העצמי, הקניית כלים וידע, ויצירה עצמאית באמנות. נעבוד בטכניקות של רישום ואקריליק.',
      schedules: [
        { label: 'גילאי 5.5-7', times: ['שלישי 16:45-18:00', 'חמישי 16:45-18:00'] },
        { label: 'גילאי 8-11', times: ['שני 15:30-16:45', 'שני 16:45-18:00', 'חמישי 15:30-16:45'] },
        { label: 'גילאי 11-15', times: ['שלישי 15:30-16:45'] }
      ],
      imageUrl: 'https://github.com/user-attachments/assets/ac703243-78ca-46e1-a996-a62f532898c8',
      category: 'child'
    }
  ];

  filteredClasses: ArtClass[] = [];

  ngOnInit(): void {
    this.updateFilteredClasses();
  }

  ngOnChanges(): void {
    this.updateFilteredClasses();
  }

  private updateFilteredClasses(): void {
    if (this.viewMode === 'adult') {
      this.filteredClasses = this.classes.filter(c => c.category === 'adult');
    } else if (this.viewMode === 'child') {
      this.filteredClasses = this.classes.filter(c => c.category === 'child');
    } else {
      this.filteredClasses = this.classes; // both
    }
  }

  isImageLeft(index: number): boolean {
    return index % 2 === 0; // Even indices (0, 2) = left, odd (1, 3) = right
  }
}

