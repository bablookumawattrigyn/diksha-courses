import React, { useEffect } from 'react';
import * as am4core from '@amcharts/amcharts4/core';
import * as am4charts from '@amcharts/amcharts4/charts';
import am4themes_animated from '@amcharts/amcharts4/themes/animated';
import Leaderboard from './Leaderboard';

am4core.useTheme(am4themes_animated);

type ProgressChartData = {
    totalModule: number;
    completedModules: number;
};

type LearningHoursPoint = {
    date: Date | string;
    hours: number;
};

function amChart(amChartId: string, chartData: ProgressChartData) {
    let chart: am4charts.PieChart | null = null;
    let hideTimeoutId: number | null = null;

    const timeoutId = window.setTimeout(() => {
        const chartContainer = document.getElementById(amChartId);
        if (chartContainer) {
            const parent = chartContainer.parentNode as ParentNode | null;
            if (parent && 'querySelector' in parent) {
                const existingHeading = (parent as ParentNode & { querySelector: (selector: string) => Element | null }).querySelector('.chart-heading');
                if (!existingHeading) {
                    const heading = document.createElement('h5');
                    heading.textContent = 'Progress Tracker';
                    heading.classList.add('chart-heading');
                    heading.style.textAlign = 'center';
                    heading.style.margin = '8px 0 4px 0';
                    heading.style.fontSize = '16px';
                    heading.style.fontWeight = '600';
                    parent.insertBefore(heading, chartContainer);
                }
            }
        }

        am4core.useTheme(am4themes_animated);

        chart = am4core.create(amChartId, am4charts.PieChart);
        chart.logo.disabled = true;
        chart.innerRadius = am4core.percent(60);

        chart.startAngle = 0;
        chart.endAngle = 360;

        chart.data = [
            { status: 'Completed', count: chartData.completedModules },
            { status: 'Pending', count: chartData.totalModule - chartData.completedModules }
        ];

        const pieSeries = chart.series.push(new am4charts.PieSeries());
        pieSeries.dataFields.value = 'count';
        pieSeries.dataFields.category = 'status';

        pieSeries.legendSettings.labelText = '{value} {category}';

        const completedGradient = new am4core.LinearGradient();
        completedGradient.rotation = 180;
        completedGradient.stops.push({ offset: 0, color: am4core.color('#7F4202') });
        completedGradient.stops.push({ offset: 0.5144, color: am4core.color('#CA6B07') });
        completedGradient.stops.push({ offset: 1, color: am4core.color('#7F4202') });

        const pendingGradient = new am4core.LinearGradient();
        pendingGradient.rotation = 90;
        pendingGradient.stops.push({ offset: 0, color: am4core.color('#CAA446') });
        pendingGradient.stops.push({ offset: 0.45, color: am4core.color('#FAD968') });
        pendingGradient.stops.push({ offset: 0.55, color: am4core.color('#FAD968') });
        pendingGradient.stops.push({ offset: 1, color: am4core.color('#CAA446') });

        pieSeries.slices.template.fillOpacity = 1;

        pieSeries.slices.template.adapter.add('fill', (fill, target) => {
            const category = (target?.dataItem as any)?.category as string | undefined;
            if (category === 'Completed') return completedGradient;
            if (category === 'Pending') return pendingGradient;
            return fill;
        });

        pieSeries.labels.template.disabled = true;
        pieSeries.ticks.template.disabled = true;

        pieSeries.slices.template.adapter.add('radius', (radius, target) => {
            const category = (target?.dataItem as any)?.category as string | undefined;
            if (category === 'Pending') return radius * 1.15;
            return radius;
        });

        chart.legend = new am4charts.Legend();
        chart.legend.position = 'bottom';
        chart.legend.layout = 'horizontal';
        chart.legend.contentAlign = 'center';
        chart.legend.paddingTop = 0;
        chart.legend.paddingBottom = 0;
        chart.legend.labels.template.fontSize = 12;
        chart.legend.labels.template.fontWeight = 'bold';

        chart.legend.itemContainers.template.paddingTop = 0;
        chart.legend.itemContainers.template.paddingBottom = 0;
        chart.legend.itemContainers.template.paddingLeft = 0;
        chart.legend.itemContainers.template.paddingRight = 0;
        chart.legend.itemContainers.template.marginTop = 0;
        chart.legend.itemContainers.template.marginBottom = 0;
        chart.legend.itemContainers.template.minHeight = undefined;
        chart.legend.itemContainers.template.height = 20;
        chart.legend.itemContainers.template.valign = 'middle';

        chart.legend.markers.template.width = 6;
        chart.legend.markers.template.height = 6;
        (chart.legend.markers.template as any).cornerRadius = 3;
        chart.legend.markers.template.valign = 'middle';

        // keep legend full-width without relying on Percent typing
        chart.legend.scrollable = false;

        const total = chartData.totalModule;

        const topLabel = chart.seriesContainer.createChild(am4core.Label);
        topLabel.text = 'Total';
        topLabel.horizontalCenter = 'middle';
        topLabel.verticalCenter = 'middle';
        topLabel.fontSize = 12;
        topLabel.fontWeight = '600';
        topLabel.dy = -20;

        const middleLabel = chart.seriesContainer.createChild(am4core.Label);
        middleLabel.text = total.toString();
        middleLabel.horizontalCenter = 'middle';
        middleLabel.verticalCenter = 'middle';
        middleLabel.fontSize = 24;
        middleLabel.fontWeight = '700';
        middleLabel.dy = 0;

        const bottomLabel = chart.seriesContainer.createChild(am4core.Label);
        bottomLabel.text = 'Resources';
        bottomLabel.horizontalCenter = 'middle';
        bottomLabel.verticalCenter = 'middle';
        bottomLabel.fontSize = 12;
        bottomLabel.fontWeight = '500';
        bottomLabel.dy = 20;

        hideTimeoutId = window.setTimeout(() => {
            const legendItems = document.querySelectorAll('[aria-label="Legend"] [aria-label="%"]');
            legendItems.forEach(el => {
                if (el instanceof SVGGElement || el instanceof SVGTextElement) {
                    el.setAttribute('visibility', 'hidden');
                }
            });
        }, 200);

        const el = document.getElementById(amChartId);
        if (el) el.hidden = false;

        return chart;
    }, 1500);

    const dispose = () => {
        window.clearTimeout(timeoutId);
        if (hideTimeoutId !== null) window.clearTimeout(hideTimeoutId);
        if (chart) chart.dispose();
        chart = null;
        hideTimeoutId = null;
    };

    return { timeoutId, dispose };
}

function inititalizeLearningHours(elementId: string, data: LearningHoursPoint[]) {
    am4core.useTheme(am4themes_animated);

    const chart = am4core.create(elementId, am4charts.XYChart);
    chart.logo.disabled = true;
    chart.data = data as any;

    const dateAxis = chart.xAxes.push(new am4charts.DateAxis());
    dateAxis.renderer.minGridDistance = 40;
    dateAxis.renderer.labels.template.fill = am4core.color('#8B8B8B');
    dateAxis.renderer.grid.template.stroke = am4core.color('#F3F3F3');
    (dateAxis as any).extraMin = 0;
    (dateAxis as any).extraMax = 0;
    dateAxis.startLocation = 0;
    dateAxis.endLocation = 1;
    dateAxis.renderer.cellStartLocation = 0;
    dateAxis.renderer.cellEndLocation = 1;
    dateAxis.cursorTooltipEnabled = false;

    const valueAxis = chart.yAxes.push(new am4charts.ValueAxis());
    valueAxis.min = 0;
    valueAxis.max = 80;
    valueAxis.strictMinMax = true;
    valueAxis.renderer.labels.template.fill = am4core.color('#8B8B8B');
    valueAxis.renderer.line.strokeOpacity = 0;
    valueAxis.renderer.minGridDistance = 30;
    valueAxis.renderer.ticks.template.strokeOpacity = 0;
    valueAxis.renderer.numberFormatter = new am4core.NumberFormatter();
    valueAxis.renderer.numberFormatter.numberFormat = '#';
    valueAxis.renderer.labels.template.adapter.add('textOutput', (text) => {
        const n = Number.parseInt(String(text), 10);
        return Number.isFinite(n) && n % 20 === 0 ? String(text) : '';
    });
    valueAxis.cursorTooltipEnabled = false;

    const mainSeries = chart.series.push(new am4charts.LineSeries());
    mainSeries.dataFields.valueY = 'hours';
    mainSeries.dataFields.dateX = 'date';
    mainSeries.strokeWidth = 2;
    mainSeries.tensionX = 0.8;
    mainSeries.stroke = am4core.color('#c96d00');

    const gradient = new am4core.LinearGradient();
    gradient.addColor(am4core.color('#FFF7EB'), 0);
    gradient.addColor(am4core.color('#FFFFFF'), 1);
    gradient.rotation = 90;
    mainSeries.fill = gradient;
    mainSeries.fillOpacity = 1;

    const shadowLine = chart.series.push(new am4charts.LineSeries());
    shadowLine.dataFields.valueY = 'hours';
    shadowLine.dataFields.dateX = 'date';
    shadowLine.strokeWidth = 6;
    shadowLine.tensionX = 0.9;
    shadowLine.tooltipText = '';
    shadowLine.fillOpacity = 0;
    shadowLine.stroke = am4core.color('rgba(251, 174, 66, 1)');
    shadowLine.strokeOpacity = 0.3;

    // Offset shadow downwards slightly (match the original site)
    (shadowLine as any).adapter.add('y', (y: number) => y + 9);

    chart.series.moveValue(shadowLine, 0);

    const tooltipGradient = new am4core.LinearGradient();
    tooltipGradient.rotation = 0;
    tooltipGradient.addColor(am4core.color('#7F4202'), 1);
    tooltipGradient.addColor(am4core.color('#A55B10'), 0.9);
    tooltipGradient.addColor(am4core.color('#7F4202'), 1);

    mainSeries.tooltip.getFillFromObject = false;
    mainSeries.tooltip.background.fill = tooltipGradient;
    mainSeries.tooltip.background.fillOpacity = 1;
    mainSeries.tooltip.background.filters.clear();
    mainSeries.tooltip.background.strokeOpacity = 0;
    mainSeries.tooltip.background.strokeWidth = 0;
    mainSeries.tooltip.background.cornerRadius = 4;
    mainSeries.tooltip.label.fill = am4core.color('#FFFFFF');
    mainSeries.tooltip.label.fontWeight = 'bold';
    mainSeries.tooltip.label.opacity = 1;
    mainSeries.tooltip.pointerOrientation = 'down';
    (mainSeries.tooltip as unknown as Record<string, any>)['pointerLength'] = 10;
    (mainSeries.tooltip as unknown as Record<string, any>)['pointerWidth'] = 15;
    mainSeries.tooltipText = "{valueY} Hours, {dateX.formatDate('EEE dd MMMM')}";

    chart.cursor = new am4charts.XYCursor();
    chart.cursor.xAxis = dateAxis;

    return {
        dispose: () => chart.dispose()
    };
}

const Dashboard: React.FC = () => {
    // Sample progress data
    const progressData = [
        { 
            id: 1,
            heading: 'Exploring Literature: Stories & Styles',
            duedate: '12-07-2024',
            hoursSpent: '10',
            title: 'Resources Status',
            chartData: { totalModule: 100, completedModules: 25 }
        },
        { 
            id: 2, 
            heading: 'Exploring Literature: Stories & Styles',
            duedate: '12-07-2024',
            hoursSpent: '10',
            title: 'Resources Status',
            chartData: { totalModule: 100, completedModules: 50 }
        },
        { 
            id: 3, 
            heading: 'Exploring Literature: Stories & Styles',
            duedate: '12-07-2024',
            hoursSpent: '10',
            title: 'Resources Status',
            chartData: { totalModule: 100, completedModules: 70 }
        },
        { 
            id: 4, 
            heading: 'Exploring Literature: Stories & Styles',
            duedate: '12-07-2024',
            hoursSpent: '10',
            title: 'Resources Status',
            chartData: { totalModule: 100, completedModules: 10 }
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
        { date: new Date(2025, 0, 4), hours: 40 },
        { date: new Date(2025, 0, 5), hours: 2.5 },
        { date: new Date(2025, 0, 6), hours: 3.5 },
        { date: new Date(2025, 0, 7), hours: 50 },
        { date: new Date(2025, 0, 8), hours: 2 },
        { date: new Date(2025, 0, 9), hours: 4.5 },
        { date: new Date(2025, 0, 10), hours: 3 },
        { date: new Date(2025, 0, 11), hours: 2.5 },
        { date: new Date(2025, 0, 12), hours: 60 },
        { date: new Date(2025, 0, 13), hours: 30.5 },
        { date: new Date(2025, 0, 14), hours: 4 },
    ];

    useEffect(() => {
        const chartDisposers: Array<() => void> = [];

        progressData.forEach((item) => {
            const { dispose } = amChart(`chartdiv-${item.id}`, item.chartData);
            chartDisposers.push(dispose);
        });

        const { dispose: disposeLearningChart } = inititalizeLearningHours('learningTimeChart', learningTimeData);

        return () => {
            chartDisposers.forEach(dispose => dispose());
            disposeLearningChart();
        };
    }, []);

    return (
        <div className="dashboard">
            <h1>Hi Vidya! Welcome to DIKSHA</h1>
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
                <div className="col-md-4">
                    <div className="dashboard__leaderboard">
                        <Leaderboard token="eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJodHRwczovL2Rldi1sZWFybmluZy5kaWtzaGEuZ292LmluIiwidXNlciI6eyJpZCI6IjE1MzcyIn0sImlhdCI6MTc2OTY3NDAxOSwiZXhwIjoxNzY5NzYwNDE5fQ.keS5Edsq6zi57yabvGXGgkgWYViNqb3V43DLQ08uS5c" courses={courses} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
