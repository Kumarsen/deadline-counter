import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DeadlineCounter } from './deadline-counter';
import { RouterModule } from '@angular/router';



@NgModule({
  declarations: [DeadlineCounter],
  imports: [
    CommonModule,RouterModule.forChild([{path: '', component: DeadlineCounter}])
  ]
})
export class DeadlineCounterModule { }
