/**
 * Checks if a 13-digit RSA ID is valid using the Luhn Algorithm.
 */
exports.validateRSAID = (id) => {
    if (!id || !/^\d{13}$/.test(id)) return false;

    let sum = 0;
    for (let i = 0; i < 13; i++) {
        let digit = parseInt(id.charAt(i));
        if (i % 2 !== 0) {
            digit *= 2;
            if (digit > 9) digit -= 9;
        }
        sum += digit;
    }
    return (sum % 10 === 0);
};
