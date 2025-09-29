export const ADD_TO_CART = "ADD_TO_CART";

export const AddToCart = (item) => {
    return {
        type: ADD_TO_CART,
        payload: item
    };
};