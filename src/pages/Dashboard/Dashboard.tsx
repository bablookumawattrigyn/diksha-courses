import React, { useEffect } from 'react';
import * as am4core from '@amcharts/amcharts4/core';
import * as am4charts from '@amcharts/amcharts4/charts';
import am4themes_animated from '@amcharts/amcharts4/themes/animated';
import Leaderboard from './Leaderboard';

am4core.useTheme(am4themes_animated);

const Dashboard: React.FC = () => {
    // Sample progress data
    const progressData = [
        { 
            id: 1,
            heading: 'Exploring Literature: Stories & Styles',
            duedate: '12-07-2024',
            hoursSpent: '10',
            title: 'Resources Status',
            chartData: [
                { category: 'Pending', value: 75, gradient: true, gradientColors: ['#CAA446', '#FAD968', '#CAA446'] },
                { category: 'Completed', value: 25, gradient: true, gradientColors: ['#7F4202', '#CA6B07', '#7F4202'] }
            ]
        },
        { 
            id: 2, 
            heading: 'Exploring Literature: Stories & Styles',
            duedate: '12-07-2024',
            hoursSpent: '10',
            title: 'Resources Status',
            chartData: [
                { category: 'Pending', value: 50, gradient: true, gradientColors: ['#CAA446', '#FAD968', '#CAA446'] },
                { category: 'Completed', value: 50, gradient: true, gradientColors: ['#7F4202', '#CA6B07', '#7F4202'] }
            ]
        },
        { 
            id: 3, 
            heading: 'Exploring Literature: Stories & Styles',
            duedate: '12-07-2024',
            hoursSpent: '10',
            title: 'Resources Status',
            chartData: [
                { category: 'Pending', value: 30, gradient: true, gradientColors: ['#CAA446', '#FAD968', '#CAA446'] },
                { category: 'Completed', value: 70, gradient: true, gradientColors: ['#7F4202', '#CA6B07', '#7F4202'] }
            ]
        },
        { 
            id: 4, 
            heading: 'Exploring Literature: Stories & Styles',
            duedate: '12-07-2024',
            hoursSpent: '10',
            title: 'Resources Status',
            chartData: [
                { category: 'Pending', value: 90, gradient: true, gradientColors: ['#CAA446', '#FAD968', '#CAA446'] },
                { category: 'Completed', value: 10, gradient: true, gradientColors: ['#7F4202', '#CA6B07', '#7F4202'] }
            ]
        },
    ];

    // Group items in pairs for desktop view
    const groupedData = [];
    for (let i = 0; i < progressData.length; i += 2) {
        groupedData.push(progressData.slice(i, i + 2));
    }

    // TODO: Get courses from Redux/API
    const courses = [
        { id: 'overall', name: 'Overall' },
        { id: '612', name: 'English' },
        // Add more courses as needed
    ];

    // Learning time data
    const learningTimeData = [
        { date: new Date(2025, 0, 1), hours: 2 },
        { date: new Date(2025, 0, 2), hours: 3 },
        { date: new Date(2025, 0, 3), hours: 1.5 },
        { date: new Date(2025, 0, 4), hours: 4 },
        { date: new Date(2025, 0, 5), hours: 2.5 },
        { date: new Date(2025, 0, 6), hours: 3.5 },
        { date: new Date(2025, 0, 7), hours: 5 },
        { date: new Date(2025, 0, 8), hours: 2 },
        { date: new Date(2025, 0, 9), hours: 4.5 },
        { date: new Date(2025, 0, 10), hours: 3 },
        { date: new Date(2025, 0, 11), hours: 2.5 },
        { date: new Date(2025, 0, 12), hours: 6 },
        { date: new Date(2025, 0, 13), hours: 3.5 },
        { date: new Date(2025, 0, 14), hours: 4 },
    ];

    useEffect(() => {
        const charts: am4charts.PieChart[] = [];

        progressData.forEach((item) => {
            const chart = am4core.create(`chartdiv-${item.id}`, am4charts.PieChart);
            chart.data = item.chartData;

            const pieSeries = chart.series.push(new am4charts.PieSeries());
            pieSeries.dataFields.value = 'value';
            pieSeries.dataFields.category = 'category';
            pieSeries.slices.template.stroke = am4core.color('#fff');
            pieSeries.slices.template.strokeWidth = 2;
            pieSeries.slices.template.strokeOpacity = 1;
            pieSeries.labels.template.disabled = true;
            pieSeries.ticks.template.disabled = true;

            // Apply gradient to all slices
            pieSeries.slices.template.adapter.add('fill', (fill, target) => {
                if (target.dataItem && target.dataItem.dataContext) {
                    const context = target.dataItem.dataContext as any;
                    if (context.gradient && context.gradientColors) {
                        const gradient = new am4core.LinearGradient();
                        context.gradientColors.forEach((color: string) => {
                            gradient.addColor(am4core.color(color));
                        });
                        return gradient;
                    }
                }
                return fill;
            });

            chart.innerRadius = am4core.percent(60);

            // Add legend
            chart.legend = new am4charts.Legend();
            chart.legend.position = 'bottom';
            chart.legend.fontSize = 12;
            chart.legend.markers.template.width = 10;
            chart.legend.markers.template.height = 10;
            
            // Make legend markers circular
            const markerTemplate = chart.legend.markers.template;
            const marker = markerTemplate.children.getIndex(0) as am4core.RoundedRectangle;
            marker.cornerRadius(10, 10, 10, 10);

            // Customize legend labels to show values in bold black
            chart.legend.labels.template.text = '{category}';
            chart.legend.valueLabels.template.text = '{value}';
            chart.legend.valueLabels.template.fill = am4core.color('#000');
            chart.legend.valueLabels.template.fontWeight = 'bold';
            chart.legend.valueLabels.template.fontSize = 12;
            chart.legend.labels.template.marginRight = 10;

            charts.push(chart);
        });

        // Create area chart for learning time
        const areaChart = am4core.create('learningTimeChart', am4charts.XYChart);
        areaChart.data = learningTimeData;

        // Create date axis
        const dateAxis = areaChart.xAxes.push(new am4charts.DateAxis());
        dateAxis.renderer.grid.template.location = 0;
        dateAxis.renderer.minGridDistance = 50;
        dateAxis.renderer.labels.template.fill = am4core.color('#666');
        dateAxis.renderer.labels.template.fontSize = 12;

        // Create value axis
        const valueAxis = areaChart.yAxes.push(new am4charts.ValueAxis());
        valueAxis.title.text = 'Hours';
        valueAxis.title.fill = am4core.color('#666');
        valueAxis.renderer.labels.template.fill = am4core.color('#666');
        valueAxis.renderer.labels.template.fontSize = 12;

        // Create series
        const series = areaChart.series.push(new am4charts.LineSeries());
        series.dataFields.valueY = 'hours';
        series.dataFields.dateX = 'date';
        series.strokeWidth = 1;
        series.stroke = am4core.color('#A55B10');
        series.fill = am4core.color('#FFF7EB');
        series.fillOpacity = 0.3;
        series.tensionX = 0.8;

        // Add tooltip
        series.tooltipText = '{dateX.formatDate("MMM dd")}: {valueY} hours';
        series.tooltip.pointerOrientation = 'vertical';
        series.tooltip.background.cornerRadius = 4;
        series.tooltip.background.fillOpacity = 0.9;
        series.tooltip.fontSize = 12;
        series.tooltip.fill = am4core.color('#A55B10');

        // Add cursor
        areaChart.cursor = new am4charts.XYCursor();
        areaChart.cursor.lineY.disabled = true;
        areaChart.cursor.lineX.stroke = am4core.color('#999');
        areaChart.cursor.lineX.strokeWidth = 1;
        areaChart.cursor.lineX.strokeDasharray = '3,3';

        return () => {
            charts.forEach(chart => chart.dispose());
            areaChart.dispose();
        };
    }, []);

    return (
        <div className="dashboard">
            <h1>Hi Vidya! Welcome to DIKSHA </h1>
            <div className="row">
                <div className="col-md-8">
                    <div className="row mb-3">
                        <div className="col-md-12">
                            <div className="card pb-3">
                                <div className="card-header">My Progress</div>
                                <div className="card-body">
                                    {/* Desktop: Show 2 items per slide */}
                                    <div id="progressCarouselDesktop" className="carousel slide d-none d-md-block" data-bs-ride="carousel">
                                        <div className="carousel-indicators">
                                            {groupedData.map((_, index) => (
                                                <button
                                                    key={index}
                                                    type="button"
                                                    data-bs-target="#progressCarouselDesktop"
                                                    data-bs-slide-to={index}
                                                    className={index === 0 ? 'active' : ''}
                                                    aria-current={index === 0 ? 'true' : 'false'}
                                                    aria-label={`Slide ${index + 1}`}
                                                ></button>
                                            ))}
                                        </div>
                                        <div className="carousel-inner">
                                            {groupedData.map((group, index) => (
                                                <div key={index} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                                                    <div className="row">
                                                        {group.map((item) => (
                                                            <div key={item.id} className="col-md-6">
                                                                <div className="carousel-card p-0 m-0 rounded text-center">
                                                                    <h5 className="mb-1">{item.heading}</h5>
                                                                    <small className="d-block mb-4 text-center">
                                                                        <span className="me-3">Due Date : {item.duedate}</span>
                                                                        <span>Hours Spent : {item.hoursSpent}</span>
                                                                    </small>
                                                                    <h6 className="mb-2">{item.title}</h6>
                                                                    <div id={`chartdiv-${item.id}`} style={{ width: '100%', height: '200px' }}></div>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div id="progressCarouselMobile" className="carousel slide d-md-none" data-bs-ride="carousel">
                                        <div className="carousel-indicators">
                                            {progressData.map((item, index) => (
                                                <button
                                                    key={item.id}
                                                    type="button"
                                                    data-bs-target="#progressCarouselMobile"
                                                    data-bs-slide-to={index}
                                                    className={index === 0 ? 'active' : ''}
                                                    aria-current={index === 0 ? 'true' : 'false'}
                                                    aria-label={`Slide ${index + 1}`}
                                                ></button>
                                            ))}
                                        </div>
                                        <div className="carousel-inner">
                                            {progressData.map((item, index) => (
                                                <div key={item.id} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                                                    <div className="carousel-card p-0 m-0 rounded mx-3 text-center">
                                                        <h5 className="mb-1">{item.heading}</h5>
                                                        <small className="me-3">
                                                            <span>Due Date : {item.duedate}</span>
                                                            <span>Hours Spent : {item.hoursSpent}</span>
                                                        </small>
                                                        <h6 className="mb-2">{item.title}</h6>
                                                        <div id={`chartdiv-${item.id}`} style={{ width: '100%', height: '200px' }}></div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row mb-3">
                        <div className="col-md-6 d-flex">
                            <div className="card flex-fill">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    Your Learning Time (151 Hrs)
                                    <select name="" className="form-select w-auto" id="">
                                        <option value="" selected>2025</option>
                                    </select>
                                </div>
                                <div className="card-body">
                                    <div id="learningTimeChart" style={{ width: '100%', height: '300px' }}></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 d-flex">
                            <div className="card flex-fill">
                                <div className="card-header d-flex justify-content-between align-items-center">
                                    Live Class Schedule
                                    <input type="date" className="form-control w-auto" />
                                </div>
                                <div className="card-body pb-0 course-schedule">
                                    <div className="card mb-3">
                                        <div className="card-body">
                                            <p className="mb-2">Course</p>
                                            <h6 className="mb-1">Mathematics - Algebra Basics</h6>
                                            <p className="course-timings mb-1">9:00 AM - 9:30 AM</p>
                                            <p className="text-end m-0"><a href="#" className="btn btn-primary btn-sm px-3">Join</a></p>
                                        </div>
                                    </div>
                                    <div className="card mb-3">
                                        <div className="card-body">
                                            <p className="mb-2">Course</p>
                                            <h6 className="mb-1">History: Ancient to Modern Era</h6>
                                            <p className="course-timings mb-1">11:00 AM - 11:30 AM</p>
                                            <p className="text-end m-0"><a href="#" className="btn btn-primary btn-sm px-3">Join</a></p>
                                        </div>
                                    </div>
                                    <div className="card mb-3">
                                        <div className="card-body">
                                            <p className="mb-2">Course</p>
                                            <h6 className="mb-1">History: Ancient to Modern Era</h6>
                                            <p className="course-timings mb-1">11:00 AM - 11:30 AM</p>
                                            <p className="text-end m-0"><a href="#" className="btn btn-primary btn-sm px-3">Join</a></p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4 d-flex">
                    <div className="dashboard__leaderboard">
                        <Leaderboard token="eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJodHRwczovL2Rldi1sZWFybmluZy5kaWtzaGEuZ292LmluIiwidXNlciI6eyJpZCI6IjE1MzcyIn0sImlhdCI6MTc2OTY3NDAxOSwiZXhwIjoxNzY5NzYwNDE5fQ.keS5Edsq6zi57yabvGXGgkgWYViNqb3V43DLQ08uS5c" courses={courses} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
