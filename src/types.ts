export type Period='day'|'week'|'month'|'year';
export type Activity={id:string;name:string;icon:string;color:string;unit:string;target:number;cadence:'daily'|'weekly';archived?:boolean};
export type Log={id:string;activityId:string;value:number;at:string;note?:string};
