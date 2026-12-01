"use client";
import './globals.css';
import { useState } from 'react';
import Image from 'next/image';

import LargeButtons from "../components/large_buttons"; // Replace this import with the correct path

export default function Home() {

    return (
        <div data-theme="light" className= "hero min-h-screen bg-base-200 bg-middle_green text-white">
        <div className= "hero-content flex-col ">
            <img src ="logoround.png" width = "100" height = "100"/>
            <p className="title1" style={{paddingTop: '10px'}}> Welcome to Arbor!</p> 
            <h1 className = "content1_bold" style={{ width:'650px', textAlign: 'center', marginBottom: '10px'}}>Ever wished for an AI genie to make your evaluation process more streamlined, efficient and unbiased? Say hello to Arbor: your co-pilot on the journey to identify the next big idea.</h1>
            <ol className = "content1" style={{width:'650px', paddingBottom:"30px"}}>
                <li style={{ paddingBottom: "8px" }}>
                1. 🚀 Turn insights into action! Our AI-powered analysis uncovers 
                emerging trends, identifies hidden opportunities, and helps you 
                make smarter, faster decisions.
                </li>
                <li style={{ paddingBottom: "8px" }}>
                2. 🎯 Your vision, your criteria! Customize your evaluation 
                with the metrics that matter most to your goals and business strategy.
                </li>
                <li style={{ paddingBottom: "8px" }}>
                3. 📊 See the bigger picture! Transform complex data into intuitive 
                visualizations that reveal your idea's strengths, potential risks, 
                and opportunities for growth.
                </li>
            </ol>
            <LargeButtons />
        </div>
        </div>
    )
}