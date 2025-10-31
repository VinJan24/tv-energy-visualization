// Filter options for screen type (LED, LCD, OLED)
const filters_screen = [
    { id: "all", label: "All", isActive: true },
    { id: "LED", label: "LED", isActive: false },
    { id: "LCD", label: "LCD", isActive: false },
    { id: "OLED", label: "OLED", isActive: false }
];

// Filter options for screen size (24", 32", 55", etc.)
const filters_size = [
    { id: "all", label: "All Sizes", isActive: true },
    { id: "24", label: '24"', isActive: false },
    { id: "32", label: '32"', isActive: false },
    { id: "55", label: '55"', isActive: false },
    { id: "65", label: '65"', isActive: false },
    { id: "98", label: '98"', isActive: false }
];

// Populate the filter buttons for screen type and size
const populateFilters = (data) => {
    // Screen type filter buttons
    d3.select("#filters_screen")
        .selectAll("button")
        .data(filters_screen)
        .join("button")
        .attr("class", d => d.isActive ? "active" : "")
        .text(d => d.label)
        .on("click", (event, d) => {
            // Handle button click
            if (!d.isActive) {
                // Make all buttons inactive
                filters_screen.forEach(filter => filter.isActive = false);
                d.isActive = true;
                
                // Update button classes
                d3.selectAll("#filters_screen button")
                    .classed("active", filter => filter.id === d.id);
                
                // Update the histogram with the filtered data
                updateHistogram(data);
            }
        });

    // Screen size filter buttons
    d3.select("#filters_size")
        .selectAll("button")
        .data(filters_size)
        .join("button")
        .attr("class", d => d.isActive ? "active" : "")
        .text(d => d.label)
        .on("click", (event, d) => {
            // Handle button click
            if (!d.isActive) {
                // Make all buttons inactive
                filters_size.forEach(filter => filter.isActive = false);
                d.isActive = true;
                
                // Update button classes
                d3.selectAll("#filters_size button")
                    .classed("active", filter => filter.id === d.id);
                
                // Update the histogram with the filtered data
                updateHistogram(data);
            }
        });
};

// Function to update the histogram based on active filters
const updateHistogram = (data) => {
    // Get the active screen type and size filters
    const activeScreenFilter = filters_screen.find(f => f.isActive);
    const activeSizeFilter = filters_size.find(f => f.isActive);

    // Filter the data based on the active screen type
    let filteredData = activeScreenFilter.id === "all" ? data : data.filter(tv => tv.screenTech === activeScreenFilter.id);

    // Filter the data based on the active size filter
    if (activeSizeFilter.id !== "all") {
        const sizeNum = parseInt(activeSizeFilter.id);
        filteredData = filteredData.filter(tv => Math.abs(tv.screenSize - sizeNum) <= 5);
    }

    // Use the filtered data to create bins for the histogram
    const updatedBins = d3.bin().value(d => d.energyConsumption)(filteredData);

    // Update the Y-axis scale based on the filtered data
    const newMaxLength = d3.max(updatedBins, d => d.length);
    yScale.domain([0, newMaxLength]).nice();

    // Update the Y-axis
    d3.select("#chart g.y-axis")
        .transition()
        .duration(500)
        .call(d3.axisLeft(yScale));

    // Update the histogram bars
    d3.selectAll("#chart rect")
        .data(updatedBins)
        .transition()
        .duration(500)
        .ease(d3.easeCubicInOut)
        .attr("x", d => xScale(d.x0))
        .attr("y", d => yScale(d.length))
        .attr("width", d => xScale(d.x1) - xScale(d.x0))
        .attr("height", d => innerHeight - yScale(d.length));
};
