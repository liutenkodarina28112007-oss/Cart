export const getTotals = (cart) => {
    let total = 0;
    for (const item of cart.values()) {
        total += item.price * item.amount;
    }
    return total;
};  

export const getAmount = (cart) => {
    let amount = 0;
    for (const item of cart.values()) {
        amount += item.amount;
    }
    return amount;
};      