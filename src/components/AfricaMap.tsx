import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import * as topojson from 'topojson-client';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export default function AfricaMap() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    const width = 800;
    const height = 800;

    // Clear previous
    svg.selectAll("*").remove();

    // Projection focused on Africa
    const projection = d3.geoMercator()
      .scale(450)
      .center([18, 5])
      .translate([width / 2, height / 2]);

    const path = d3.geoPath().projection(projection);

    // Load world map data
    d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json").then((data: any) => {
      const countries = topojson.feature(data, data.objects.countries) as any;
      
      // List of African country names to highlight/filter if needed
      // For now we'll just show the map and let the user click.
      // We can filter by bounding box to keep it clean.

      svg.append("g")
        .selectAll("path")
        .data(countries.features)
        .enter()
        .append("path")
        .attr("d", path)
        .attr("fill", "#f5f5f0")
        .attr("stroke", "#d1d1d1")
        .attr("stroke-width", 0.5)
        .attr("class", "country transition-colors duration-200")
        .style("cursor", "pointer")
        .on("mouseover", function(event, d: any) {
          d3.select(this).attr("fill", "#141414").attr("stroke", "#141414");
          setHoveredCountry(d.properties.name);
        })
        .on("mouseout", function() {
          d3.select(this).attr("fill", "#f5f5f0").attr("stroke", "#d1d1d1");
          setHoveredCountry(null);
        })
        .on("click", (event, d: any) => {
          navigate(`/directory?search=${d.properties.name}`);
        });
    });
  }, [navigate]);

  return (
    <div className="relative w-full max-w-4xl mx-auto aspect-square bg-stone-50 rounded-3xl border border-black/5 overflow-hidden">
      <div className="absolute top-8 left-8 z-10">
        <h2 className="text-4xl font-light tracking-tight text-black serif">Interactive Map</h2>
        <p className="text-stone-500 mt-2">Click a country to explore its wonders</p>
      </div>
      
      {hoveredCountry && (
        <div className="absolute bottom-8 right-8 z-10 bg-black text-white px-4 py-2 rounded-full text-sm font-medium">
          {hoveredCountry}
        </div>
      )}

      <svg
        ref={svgRef}
        viewBox="0 0 800 800"
        className="w-full h-full"
      />
    </div>
  );
}
