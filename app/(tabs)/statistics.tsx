import React, { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Rect } from 'react-native-svg';

const screenWidth = Dimensions.get('window').width;
const chartWidth = screenWidth - 32;
const chartHeight = 150;

const StatisticsScreen = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('Days');

  const periods = ['Days', 'Weeks', 'Months', 'All'];

  // TODO: Replace with actual API/database call
  const generateDailyData = (days: number) => {
    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const data = [];
    
    for (let i = 0; i < days; i++) {
      const dayIndex = i % 7;
      const weekNumber = Math.floor(i / 7) + 1;
      const dayOfWeek = dayNames[dayIndex];
      
      const baseQuality = 70 + Math.sin(i * 0.3) * 15 + Math.random() * 10;
      const quality = Math.max(50, Math.min(100, Math.round(baseQuality)));
      
      const baseBedtime = 22 + Math.sin(i * 0.2) * 1.5 + Math.random() * 1;
      let bedtime = Math.round(baseBedtime * 2) / 2;
      if (bedtime >= 24) bedtime = bedtime - 24;
      if (bedtime < 20 && bedtime > 3) bedtime = bedtime + 4;
      
      let label;
      if (days <= 7) {
        label = dayOfWeek;
      } else if (days <= 31) {
        label = `${dayOfWeek[0]}`;
      } else {
        label = `${dayOfWeek[0]}`;
      }
      
      data.push({
        label,
        value: quality,
        time: bedtime,
        fullLabel: days <= 14 ? dayOfWeek : `${dayOfWeek} ${weekNumber}`,
      });
    }
    
    return data;
  };

  const getDaysForPeriod = (period: string) => {
    switch (period) {
      case 'Days': return 7;
      case 'Weeks': return 14;
      case 'Months': return 30;
      case 'All': return 90;
      default: return 7;
    }
  };

  const daysCount = getDaysForPeriod(selectedPeriod);
  const allDailyData = generateDailyData(90);
  
  const sleepQualityData = allDailyData.slice(0, daysCount);
  const bedtimeData = allDailyData.slice(0, daysCount);

  const dataValues = sleepQualityData.map(item => item.value);
  const maxSleepQuality = Math.max(...dataValues);
  const minSleepQuality = Math.min(...dataValues);
  
  let adjustedMin = Math.max(0, Math.floor(minSleepQuality / 10) * 10 - 10);
  let adjustedMax = Math.min(100, Math.ceil(maxSleepQuality / 10) * 10 + 10);
  
  if (adjustedMin >= adjustedMax) {
    adjustedMax = adjustedMin + 20;
  }
  
  const gridValues = [];
  for (let i = adjustedMin; i <= adjustedMax; i += 10) {
    gridValues.push(i);
  }
  
  // TODO: Refactor dynamic styling logic into helper functions
  let barWidth, spacing;
  if (sleepQualityData.length <= 7) {
    barWidth = 20;
    spacing = (chartWidth - (sleepQualityData.length * barWidth)) / (sleepQualityData.length + 1);
  } else if (sleepQualityData.length <= 14) {
    barWidth = 12;
    spacing = (chartWidth - (sleepQualityData.length * barWidth)) / (sleepQualityData.length + 1);
  } else if (sleepQualityData.length <= 30) {
    barWidth = 6;
    spacing = (chartWidth - (sleepQualityData.length * barWidth)) / (sleepQualityData.length + 1);
  } else {
    barWidth = 4;
    spacing = (chartWidth - (sleepQualityData.length * barWidth)) / (sleepQualityData.length + 1);
  }

  const renderBarChart = () => {
    return (
      <View style={{ width: chartWidth }}>
        <Svg width={chartWidth} height={chartHeight}>
          {gridValues.map((value, index) => (
            <Rect
              key={index}
              x={0}
              y={(chartHeight / (gridValues.length - 1)) * index}
              width={chartWidth}
              height={1}
              fill="#2A3441"
              opacity={0.3}
            />
          ))}
          
          {sleepQualityData.map((item, index) => {
            const barHeight = ((item.value - adjustedMin) / (adjustedMax - adjustedMin)) * chartHeight;
            const x = spacing + index * (barWidth + spacing);
            const y = chartHeight - barHeight;
            
            return (
              <Rect
                key={index}
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                fill="#FFC374"
                rx={4}
              />
            );
          })}
        </Svg>
      </View>
    );
  };

  const formatTime = (time: number) => {
    let hours = Math.floor(time);
    
    if (hours >= 24) {
      hours = hours - 24;
    }
    
    let period, displayHours;
    if (hours === 0) {
      period = 'am';
      displayHours = 12;
    } else if (hours < 12) {
      period = 'am';
      displayHours = hours;
    } else if (hours === 12) {
      period = 'pm';
      displayHours = 12;
    } else {
      period = 'pm';
      displayHours = hours - 12;
    }
    
    return `${displayHours}${period}`;
  };

  const adjustedMinTime = 20;
  const adjustedMaxTime = 27;
  
  const normalizeBedtime = (time: number) => {
    if (time < 6) {
      return time + 24;
    }
    return time;
  };

  const numSteps = 5;
  const rawTimes = [20, 22, 24, 26, 27];
  const timeLabels = rawTimes.map(time => formatTime(time));

  const renderAreaChart = () => {
    const chartData = bedtimeData.map(item => ({
      value: normalizeBedtime(item.time),
      label: item.label,
    }));
  
    let chartSpacing;
    if (bedtimeData.length <= 7) {
      chartSpacing = chartWidth / (bedtimeData.length + 1);
    } else if (bedtimeData.length <= 14) {
      chartSpacing = chartWidth / (bedtimeData.length + 1);
    } else if (bedtimeData.length <= 30) {
      chartSpacing = chartWidth / (bedtimeData.length + 1);
    } else {
      chartSpacing = chartWidth / (bedtimeData.length + 1);
    }
  
    return (
      <View style={{ width: chartWidth }}>
        <View style={{ position: 'relative' as const }}>
          <LineChart
            areaChart
            curved
            data={chartData}
            height={chartHeight}
            width={chartWidth}
            startFillColor="#FFC374"
            endFillColor="#FFC374"
            startOpacity={0.8}
            endOpacity={0.2}
            color="#FFC374"
            thickness={3}
            yAxisTextStyle={{ color: 'transparent', fontSize: 12 }}
            xAxisLabelTextStyle={{ color: 'gray', fontSize: 12 }}
            noOfSections={4}
            maxValue={adjustedMaxTime}
            minValue={adjustedMinTime}
            hideDataPoints={bedtimeData.length > 14}
            hideRules
            spacing={chartSpacing}
            dataPointsRadius={bedtimeData.length > 14 ? 2 : 4}
            dataPointsColor="#FFC374"
            yAxisThickness={0}
            xAxisThickness={0}
          />
          <View style={styles.bedtimeYAxisLabels}>
            {timeLabels.map((label, index) => (
              <Text key={index} style={styles.bedtimeYAxisLabel}>{label}</Text>
            ))}
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Statistics</Text>
        </View>

        <View style={styles.periodSelector}>
          {periods.map((period) => (
            <TouchableOpacity
              key={period}
              style={[
                styles.periodButton,
                selectedPeriod === period && styles.periodButtonActive
              ]}
              onPress={() => setSelectedPeriod(period)}
            >
              <Text style={[
                styles.periodButtonText,
                selectedPeriod === period && styles.periodButtonTextActive
              ]}>
                {period}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Sleep quality</Text>
            <TouchableOpacity>
              <Text style={styles.moreButton}>More {'>'}</Text>
            </TouchableOpacity>
          </View>
          
          <View style={[styles.chartContainer, { width: screenWidth - 32 }]}>
            {renderBarChart()}
            
            <View style={styles.yAxisLabels}>
              {gridValues.slice().reverse().map((value) => (
                <Text key={value} style={styles.yAxisLabel}>{value}%</Text>
              ))}
            </View>
            
            <View style={[styles.xAxisLabels, { width: chartWidth }]}>
              {sleepQualityData.map((item, index) => {
                let showLabel = true;
                if (sleepQualityData.length > 14) {
                  showLabel = index % 5 === 0;
                } else if (sleepQualityData.length > 7) {
                  showLabel = index % 2 === 0;
                }
                
                return showLabel ? (
                  <Text key={index} style={styles.xAxisLabel}>{item.label}</Text>
                ) : (
                  <Text key={index} style={styles.xAxisLabel}> </Text>
                );
              })}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Bed Time</Text>
            <TouchableOpacity>
              <Text style={styles.moreButton}>More {'>'}</Text>
            </TouchableOpacity>
          </View>
          
          <View style={[styles.chartContainer, { width: screenWidth - 32 }]}>
            {renderAreaChart()}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#010618',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
  },
  periodSelector: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 20,
    backgroundColor: '#1A2238',
    borderRadius: 24,
    padding: 4,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 24,
    alignItems: 'center',
  },
  periodButtonActive: {
    backgroundColor: '#4C71F5',
  },
  periodButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  periodButtonTextActive: {
    color: 'white',
    fontWeight: 'bold',
  },
  section: {
    marginHorizontal: 16,
    marginBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  moreButton: {
    color: 'white',
    fontSize: 14,
  },
  chartContainer: {
    borderRadius: 10,
    padding: 20,
    paddingLeft: 50,
    paddingBottom: 40,
    alignItems: 'center',
  },
  yAxisLabels: {
    position: 'absolute',
    left: 0,
    top: 20,
    height: chartHeight,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingRight: 10,
  },
  yAxisLabel: {
    color: 'gray',
    fontSize: 12,
  },
  xAxisLabels: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
    marginBottom: 10,
  },
  xAxisLabel: {
    color: 'gray',
    fontSize: 12,
  },
  bedtimeYAxisLabels: {
    position: 'absolute',
    left: 0,
    top: 0,
    height: chartHeight,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingRight: 10,
  },
  bedtimeYAxisLabel: {
    color: 'gray',
    fontSize: 12,
  },
});

export default StatisticsScreen;

