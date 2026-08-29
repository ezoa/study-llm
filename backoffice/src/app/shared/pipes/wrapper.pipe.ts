import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'wrapper',
    pure: true,
    standalone: true
})
export class WrapperFunctionPipe implements PipeTransform {
    transform(value: any, funct: any, event?: any): any {
        if (!event) {
            return funct(value);
        }
        return funct(value, event);
    }
}
