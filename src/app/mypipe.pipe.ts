import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mypipe',
  standalone: true
})
export class MypipePipe implements PipeTransform {
transform(value: string, gender:string):string
{
  debugger;
  if(gender.toString().toLowerCase()=="male")
  {
    return "Mr. " +value;
  }
  else
  {
    return "Ms. " +value;
  }
  
}

}
