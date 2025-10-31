// Load the CSV file with a row conversion function
d3.csv("data/Ex6_TVdata.csv", d => ({
    brand: d.brand,
    model: d.model,
    screenSize: +d.screenSize, // Convert to number
    screenTech: d.screenTech,
    energyConsumption: +d.energyConsumption, // Convert to number
    star: +d.star // Convert to number
})).then(data => {
    // Log the processed data to the console
    console.log(data);
    
    // Populate the filters
    populateFilters(data);

    // Call functions to create the initial histogram
    drawHistogram(data);
}).catch(error => {
    console.error("Error loading the CSV file:", error);
});
