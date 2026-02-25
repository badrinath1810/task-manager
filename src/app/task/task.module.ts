import { NgModule } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TaskListComponent } from '../task-list/task-list.component';
import { NewTaskComponent } from '../new-task/new-task.component';




@NgModule({
  declarations: [
    TaskListComponent,
    NewTaskComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule
    
  ],
  providers:[
    DatePipe
  ]
})
export class TaskModule { }
