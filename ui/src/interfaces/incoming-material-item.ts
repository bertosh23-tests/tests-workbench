import {BaseDto} from "./base-dto";

export interface IncomingMaterialItem extends BaseDto {
    materialName: string,
    quantity: number,
    price: number,
    amount: number
}
