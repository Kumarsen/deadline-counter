import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HttpClientService {
  private readonly API_URL = 'http://localhost:3000';
  constructor( private http: HttpClient) {}

  getDeadline(): Observable<DeadLine> {
    let response;
    // response = new Observable<DeadLine>(subscriber => {
    //   subscriber.next( { secondsLeft: Date.now()+30*1000 } );
    //   subscriber.complete();
    // })
    response = this.http.get<DeadLine>(`${this.API_URL}/api/deadline`);
    return response;
  }
}

export type DeadLine =  { secondsLeft: number }