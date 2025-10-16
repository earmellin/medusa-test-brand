import { Product } from "@medusajs/medusa"
import { PayloadCollectionItem } from "../modules/payload/types"

declare module "@medusajs/medusa" {
  declare interface Product {
    payload_product?: PayloadCollectionItem
  }
}
