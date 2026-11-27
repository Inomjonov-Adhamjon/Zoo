import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
    public getHello(): string {
        return "wow-wow"
    }

    public introduce(): string {
        return "hello my name is rex"
    }

    public modifyDetail(): string {
        return 'Successfully modified !';
    }
}
