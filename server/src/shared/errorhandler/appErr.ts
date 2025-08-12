export class AppErr extends Error {
    constructor (message: string, public statusCode: number) {
        super(message);
        this.statusCode = statusCode;
    }
}

export class BadRequestErr extends AppErr {
    constructor (message: string) {
        super(message, 400);
    }
}

export class NotFoundErr extends AppErr {
    constructor (message: string) {
        super(message, 404);
    }
}
export class UnauthorizedErr extends AppErr {
    constructor (message: string) {
        super(message, 401);
    }
}
export class InternalServerErr extends AppErr {
    constructor (message: string) {
        super(message, 500);
    }
}