import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder , FormGroup , Validators } from '@angular/forms';

@Component({
  selector: 'app-new-task',
  templateUrl: './new-task.component.html',
  styleUrls: ['./new-task.component.css']
})
export class NewTaskComponent implements OnInit{

  constructor(
    private formBuilder:FormBuilder ,
    private datePipe:DatePipe
  ){}

  ngOnInit(): void {
    console.log("OnInit method of new task reached");
    this.taskGroup = this.formBuilder.group({
      "taskName":["",Validators.required],
      "taskDesc":["",Validators.required],
      "finishDate":[this.datePipe.transform(new Date(), 'yyyy-MM-dd') ,Validators.required],
      "priority":["",Validators.required]
    })

  }

  taskGroup!:FormGroup;

  onSubmit(){
    console.log("Submit clicked");
    console.log(this.taskGroup.value);
    this.taskGroup.reset();
  }

}
