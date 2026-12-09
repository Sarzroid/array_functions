
const prices = [1200, 850, 2500, 400, 1800, 650, 3200, 950];  

console.log("--- Task 1 ---");
console.log("Total number of prices:", prices.length); 
console.log("First price:", prices[0]); 
console.log("Last price:", prices[prices.length - 1]); 

console.log("\n--- Task 2 ---");
const cheapest = Math.min(...prices);
const mostExpensive = Math.max(...prices);

console.log("Cheapest price:", cheapest);
console.log("Most expensive price:", mostExpensive);

console.log("\n--- Task 3 ---");
const totalSum = prices.reduce((total, currentPrice) => total + currentPrice, 0);
const averagePrice = totalSum / prices.length;

console.log("Total of all prices:", totalSum);
console.log("Average price:", averagePrice.toFixed(2)); // .toFixed(2) rounds to 2 decimal places

console.log("\n--- Task 4 ---");
const budgetPrices = prices.filter(price => price <= 1000);
const firstAbove2000 = prices.find(price => price > 2000);

console.log("Prices that fit a ₦1,000 budget:", budgetPrices);
console.log("First price above ₦2,000:", firstAbove2000);

console.log("\n--- Task 5 ---");
// 10% discount means you pay 90% of the price (price * 0.9)
const discountedPrices = prices.map(price => price * 0.9);
console.log("Prices with 10% discount:", discountedPrices);

// --- EARLY FINISHER BONUS ---
console.log("\n--- Bonus: Reusable Functions ---");

// Function for Task 2
function getPriceExtremes(anyList) {
    return {
        cheapest: Math.min(...anyList),
        mostExpensive: Math.max(...anyList)
    };
}

// Function for Task 3
function getPriceStats(anyList) {
    const total = anyList.reduce((sum, current) => sum + current, 0);
    return {
        total: total,
        average: total / anyList.length
    };
}

// Testing the functions with a different list!
const testList = [100, 200, 300];
console.log("Testing extremes on [100, 200, 300]:", getPriceExtremes(testList));
console.log("Testing stats on [100, 200, 300]:", getPriceStats(testList));