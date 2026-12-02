import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';

export default function App() {
  const [accountType, setAccountType] = useState('');

  const chooseAccount = (type) => {
    setAccountType(type);

    Alert.alert(
      'تم اختيار الحساب',
      `أنت اخترت الدخول ${type}.\nهنكمل إعداد الحساب في الخطوة الجاية.`
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor="#F5F8FC"
        barStyle="dark-content"
      />

      <View style={styles.content}>
        <View style={styles.logo}>
          <Text style={styles.logoIcon}>✚</Text>
        </View>

        <Text style={styles.appName}>Dawy</Text>
        <Text style={styles.subtitle}>
          رعايتك الصحية لحد باب بيتك
        </Text>

        <View style={styles.welcome}>
          <Text style={styles.title}>
            أهلاً بيك في Dawy
          </Text>
          <Text style={styles.description}>
            خدمات التمريض المنزلي والأشعة
            {'\n'}
            بين إيديك، في أي مكان في مصر.
          </Text>
        </View>

        <Text style={styles.question}>
          تحب تدخل بصفتك إيه؟
        </Text>

        <TouchableOpacity
          style={styles.patientButton}
          onPress={() => chooseAccount('كمريض')}
        >
          <Text style={styles.buttonTitle}>
            أنا مريض
          </Text>
          <Text style={styles.buttonSubtitle}>
            عايز أطلب خدمة منزلية
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.nurseButton}
          onPress={() => chooseAccount('كمقدم خدمة')}
        >
          <Text style={styles.nurseButtonTitle}>
            أنا مقدم خدمة
          </Text>
          <Text style={styles.nurseButtonSubtitle}>
            عايز أقدم خدمات تمريضية
          </Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          رعاية موثوقة.. في بيتك
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8FC',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: '#0D6EFD',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  logoIcon: {
    fontSize: 48,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  appName: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#123B68',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 8,
    textAlign: 'center',
  },
  welcome: {
    marginTop: 48,
    marginBottom: 32,
    alignItems: 'center',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#123B68',
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 27,
    color: '#64748B',
    textAlign: 'center',
  },
  question: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#123B68',
    marginBottom: 18,
  },
  patientButton: {
    width: '100%',
    backgroundColor: '#0D6EFD',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 14,
  },
  buttonTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  buttonSubtitle: {
    color: '#EAF2FF',
    fontSize: 14,
    marginTop: 6,
  },
  nurseButton: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#0D6EFD',
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  nurseButtonTitle: {
    color: '#0D6EFD',
    fontSize: 20,
    fontWeight: 'bold',
  },
  nurseButtonSubtitle: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 6,
  },
  footer: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 36,
  },
});
