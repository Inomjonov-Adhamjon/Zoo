import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {
    public getHello(): string {
        return "Meow"
    }

    public introduce(): string {
        return "hello my name is tom"
    }
}
