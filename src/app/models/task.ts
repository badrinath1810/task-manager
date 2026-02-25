export interface Task {
    taskId:number;
    taskName:string;
    taskDesc:string;
    createDate:Date;
    finishDate:Date;
    priority:string;
    isCompleted:boolean;
}
