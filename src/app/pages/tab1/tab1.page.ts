import { Component } from '@angular/core';
import { News } from '../../services/news';
import { Article } from 'src/app/interfaces';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {

  public articles: Article[] = [];

  constructor(private newsService: News) {}
  // Example usage:
  ngOnInit() {
    this.newsService.getTopHeadlines()
    .subscribe( articles => this.articles.push(...articles) );
  }
}
