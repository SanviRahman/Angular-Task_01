import { AfterViewInit, Component, ElementRef, QueryList, ViewChildren } from '@angular/core';

@Component({
  selector: 'app-comp1',
  templateUrl: './comp1.component.html',
  styleUrls: ['./comp1.component.css']
})
export class Comp1Component implements AfterViewInit {
  @ViewChildren('timelineItem') timelineItems!: QueryList<ElementRef<HTMLElement>>;

  milestones = [
    {
      year: '2015',
      title: 'যাত্রা শুরু',
      description: 'বাউন্ডার্ড ক্লাব সমিতির আনুষ্ঠানিক যাত্রা শুরু।',
      side: 'left'
    },
    {
      year: '2017',
      title: 'প্রথম স্বাস্থ্য ক্যাম্প',
      description: '৫০০ মানুষের বিনামূল্যে চিকিৎসা সেবা প্রদান।',
      side: 'right'
    },
    {
      year: '2019',
      title: 'শিক্ষা প্রকল্প',
      description: 'দরিদ্র শিক্ষার্থীদের জন্য বৃত্তি চালু।',
      side: 'left'
    },
    {
      year: '2021',
      title: 'কোভিড-১৯ সহায়তা',
      description: 'মহামারিতে ২০০০ পরিবারকে খাদ্য সহায়তা।',
      side: 'right'
    },
    {
      year: '2023',
      title: 'ক্যারিয়ার প্রশিক্ষণ',
      description: 'বেকার যুবকদের জন্য কম্পিউটার প্রশিক্ষণ কেন্দ্র স্থাপনা।',
      side: 'left'
    },
    {
      year: '2025',
      title: 'ডিজিটাল রূপান্তর',
      description: 'সম্পূর্ণ ডিজিটাল কার্যক্রম ও স্মার্ট সেবা চালু।',
      side: 'right'
    }
  ];

  ngAfterViewInit(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      {
        threshold: 0.35
      }
    );

    this.timelineItems.forEach((item) => observer.observe(item.nativeElement));
  }
}
