import { Image, StyleSheet, Text, View } from 'react-native';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 18) {
      return 'Good Morning';
    } else {
      return 'Good Evening';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        {/* TODO: Replace hardcoded USERNAME with actual user data */}
        <Text style={styles.usernameText}>USERNAME</Text>
        <Text style={styles.greetingText}>{getGreeting()}</Text>
      </View>

      <View style={styles.unifiedGrid}>
        <View style={styles.gridRow}>
          <View style={styles.gridCell}>
            <Image source={require('@/assets/images/discovery.png')} style={styles.icon} />
            <View style={styles.cardTextContainer}>
              {/* TODO: Fetch real stats for Nights */}
              <Text style={styles.cardValue}>2.000</Text>
              <Text style={styles.cardTitle}>Nights</Text>
            </View>
          </View>
          <View style={styles.gridDividerVertical} />
          <View style={styles.gridCell}>
            <View style={{ width: 40, height: 40, justifyContent: 'center', alignItems: 'center' }}>
              <AnimatedCircularProgress
                size={40}
                width={4}
                fill={83} // TODO: Use dynamic fill value based on quality
                tintColor="#FFC107"
                rotation={0}
              />
            </View>
            <View style={styles.cardTextContainer}>
              {/* TODO: Fetch real stats for Avg. Quality */}
              <Text style={styles.cardValue}>83%</Text>
              <Text style={styles.cardTitle}>Avg. Quality</Text>
            </View>
          </View>
        </View>
        <View style={styles.gridDividerHorizontal} />
        <View style={styles.gridRow}>
          <View style={styles.gridCell}>
            <Image source={require('@/assets/images/clock.png')} style={styles.icon} />
            <View style={styles.cardTextContainer}>
              {/* TODO: Fetch real stats for Avg. Time */}
              <Text style={styles.cardValue}>6h 56m</Text>
              <Text style={styles.cardTitle}>Avg. time</Text>
            </View>
          </View>
          <View style={styles.gridDividerVertical} />
          <View style={styles.gridCell}>
            <Image source={require('@/assets/images/backup.png')} style={styles.icon} />
            <View style={styles.cardTextContainer}>
              {/* TODO: Fetch real backup status */}
              <Text style={styles.cardValue}>On</Text>
              <Text style={styles.cardTitle}>Backup</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.spendingContainer}>
        <Text style={styles.spendingTitle}>Your spending</Text>
          <View style={styles.chartContainer}>
          <View style={styles.circularProgressWrapper}>
            {/* TODO: Replace hardcoded chart data with real activity data */}
            <AnimatedCircularProgress
              size={200}
              width={15}
              fill={75}
              tintColor="#4C71F5"
              rotation={0}
            >
              {
                (fill: number) => (
                  <Text style={styles.progressText}>
                    { Math.round(fill) }%
                  </Text>
                )
              }
            </AnimatedCircularProgress>
            <View style={styles.middleCircle}>
              <AnimatedCircularProgress
                size={160}
                width={15}
                fill={60}
                tintColor="#F5A623"
                rotation={0}
              />
            </View>
            <View style={styles.innerCircle}>
              <AnimatedCircularProgress
                size={120}
                width={15}
                fill={80}
                tintColor="#5BD1B3"
                rotation={0}
              />
            </View>
          </View>
          <View style={styles.chartLabels}>
            <View style={styles.label}>
              <View style={[styles.dot, { backgroundColor: '#4C71F5' }]} />
              <Text style={styles.labelText}>Sleep</Text>
              <Text style={styles.labelValue}>7h 30m</Text>
            </View>
            <View style={styles.label}>
              <View style={[styles.dot, { backgroundColor: '#F5A623' }]} />
              <Text style={styles.labelText}>Exercise</Text>
              <Text style={styles.labelValue}>60 min</Text>
            </View>
            <View style={styles.label}>
              <View style={[styles.dot, { backgroundColor: '#5BD1B3' }]} />
              <Text style={styles.labelText}>Water</Text>
              <Text style={styles.labelValue}>2.5L</Text>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#010618',
  },
  header: {
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  usernameText: {
    color: 'gray',
    fontSize: 14,
  },
  greetingText: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
  },
  unifiedGrid: {
    backgroundColor: '#1A2238',
    borderRadius: 10,
    marginHorizontal: 16,
    marginBottom: 15,
    overflow: 'hidden',
  },
  gridRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  gridCell: {
    flex: 1,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  gridDividerVertical: {
    width: 1,
    height: '100%',
    backgroundColor: '#2A3441',
  },
  gridDividerHorizontal: {
    height: 1,
    width: '100%',
    backgroundColor: '#2A3441',
  },
  cardTitle: {
    color: 'gray',
    fontSize: 16,
  },
  cardValue: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  cardTextContainer: {
    flex: 1,
    marginLeft: 15,
  },
  icon: {
    width: 40,
    height: 40,
  },
  spendingContainer: {
    marginTop: 20,
    paddingHorizontal: 16,
  },
  spendingTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  chartContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  circularProgressWrapper: {
    width: 200,
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  middleCircle: {
    position: 'absolute',
    top: 20,
    left: 20,
  },
  innerCircle: {
    position: 'absolute',
    top: 40,
    left: 40,
  },
  chartLabels: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
  },
  label: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 10,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  labelText: {
    color: 'gray',
    fontSize: 14,
    marginTop: 5,
  },
  labelValue: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  progressText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
});
