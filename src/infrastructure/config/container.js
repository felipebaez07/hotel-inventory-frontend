import ApiHotelItemRepository from "../repositories/ApiHotelItemRepository.js";
import CreateHotelItem        from "../../application/usecases/CreateHotelItem.js";
import GetAllHotelItems       from "../../application/usecases/GetAllHotelItems.js";
import GetHotelItemBySku      from "../../application/usecases/GetHotelItemBySku.js";
import DeleteHotelItem        from "../../application/usecases/DeleteHotelItem.js";

const repository = new ApiHotelItemRepository();

export const createHotelItem   = new CreateHotelItem(repository);
export const getAllHotelItems   = new GetAllHotelItems(repository);
export const getHotelItemBySku = new GetHotelItemBySku(repository);
export const deleteHotelItem   = new DeleteHotelItem(repository);