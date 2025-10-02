import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { NewsResponse, Article} from '../interfaces';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

const apiKey = environment.apiKey;

@Injectable({
  providedIn: 'root'
})
export class News {
  constructor( private http: HttpClient) { }

  getTopHeadlines(): Observable<Article[]> {
    return this.http.get<NewsResponse>('https://newsapi.org/v2/everything?q=tesla&from=2025-09-01&sortBy=publishedAt',{
      params: { apiKey}
    }).pipe(
      map( ({ articles }) => articles )
    );
  }
}
