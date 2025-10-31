const drawHistogram = (data) => {
    // Create a bin generator using d3.bin (for energy consumption)
    const binGenerator = d3.bin()
        .value(d => d.energyConsumption); // Using energyConsumption for binning
    
    // Generate the bins
    const bins = binGenerator(data); // Get the bins for the data
    
    console.log(bins); // Log bins for debugging purposes
    
    // Define scales (using shared constants)
    const minBin = bins[0].x0;
    const maxBin = bins[bins.length - 1].x1;
    const binsMaxLength = d3.max(bins, d => d.length);
    
    xScale
        .domain([minBin, maxBin])
        .range([0, innerWidth]);
    
    yScale
        .domain([0, binsMaxLength])
        .range([innerHeight, 0])
        .nice();
    
    // Create the SVG element for the histogram
    const svg = d3.select("#chart")
        .append("svg")
        .attr("viewBox", `0 0 ${width} ${height}`)
        .attr("preserveAspectRatio", "xMidYMid meet");
    
    const innerChart = svg.append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);
    
    innerChart
        .selectAll("rect")
        .data(bins)
        .join("rect")
        .attr("x", d => xScale(d.x0))
        .attr("y", d => yScale(d.length))
        .attr("width", d => xScale(d.x1) - xScale(d.x0))
        .attr("height", d => innerHeight - yScale(d.length))
        .attr("fill", barColor)
        .attr("stroke", bodyBackgroundColor)
        .attr("stroke-width", 2);
    
    const bottomAxis = d3.axisBottom(xScale);
    
    innerChart
        .append("g")
        .attr("transform", `translate(0,${innerHeight})`)
        .call(bottomAxis);
    
    svg
        .append("text")
        .text("Energy Consumption (kWh/year)")
        .attr("text-anchor", "end")
        .attr("x", width - margin.right)
        .attr("y", height - 5)
        .attr("class", "axis-label");
    
    const leftAxis = d3.axisLeft(yScale);
    
    innerChart
        .append("g")
        .attr("class", "y-axis")
        .call(leftAxis);
    
    svg
        .append("text")
        .text("Frequency")
        .attr("x", 30)
        .attr("y", margin.top - 10)
        .attr("class", "axis-label");
};
