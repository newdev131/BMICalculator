import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [page, setPage] = useState(0); 
  const [gender, setGender] = useState('Male');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [heightCm, setHeightCm] = useState('');
  const [isFeet, setIsFeet] = useState(false);
  const [ft, setFt] = useState('');
  const [inche, setInche] = useState('');
  const [result, setResult] = useState(null);

  const themeColor = gender === 'Male' ? '#10B981' : '#A78BFA'; 
  const fadeColor = gender === 'Male' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(167, 139, 250, 0.2)';

  const calculate = () => {
    const heightMissing = isFeet ? (!ft || !inche) : !heightCm;
    if (!age || !weight || heightMissing) {
      Alert.alert("Hey Buddy! ✋", "You missed a field! Let's fill it in so we can calculate your glow. ✨");
      return;
    }

    let hM = isFeet ? ((parseInt(ft) * 12) + parseInt(inche)) * 0.0254 : parseFloat(heightCm) / 100;
    const w = parseFloat(weight);
    const bmiVal = parseFloat((w / (hM * hM)).toFixed(1));

    const targetWeight = (22 * (hM * hM)).toFixed(1);

    let cat = '', glow = '', emoji = '', quote = '';
    if (bmiVal < 18.5) { cat = 'Underweight'; glow = '#60A5FA'; emoji = '☁️'; quote = "Nourish your strength! 🥣"; }
    else if (bmiVal < 25) { cat = 'Healthy'; glow = '#4ADE80'; emoji = '🍃'; quote = "Pure balance! ✨"; }
    else if (bmiVal < 30) { cat = 'Overweight'; glow = '#FBBF24'; emoji = '🌙'; quote = "Keep moving forward! 🐢"; }
    else { cat = 'Obese'; glow = '#F87171'; emoji = '🌸'; quote = "Be kind to your journey. ❤️"; }
    
    setResult({ bmi: bmiVal, category: cat, quote, glow, emoji, target: targetWeight });
    setPage(1);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: page === 0 ? themeColor : result.glow }]}>
          Wellness Tracker {page === 1 ? result.emoji : '✨'}
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {page === 0 ? (
          <View style={styles.content}>
            <View style={[styles.genderContainer, { borderColor: fadeColor }]}>
              {['Male', 'Female'].map((item) => (
                <TouchableOpacity key={item} onPress={() => setGender(item)} style={[styles.genderBtn, gender === item && { backgroundColor: themeColor }]}>
                  <Text style={[styles.genderText, gender === item && { color: '#000' }]}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TextInput style={[styles.input, { borderBottomColor: fadeColor }]} placeholder="Age" placeholderTextColor="#333" keyboardType="numeric" value={age} onChangeText={setAge} />
            <View style={styles.toggleRow}><Switch value={isFeet} onValueChange={setIsFeet} trackColor={{ false: "#111", true: themeColor }} /><Text style={styles.toggleText}>{isFeet ? "FEET/IN" : "CM"}</Text></View>
            {isFeet ? (
              <View style={styles.row}>
                <TextInput style={[styles.input, { width: 60, marginRight: 15, borderBottomColor: fadeColor }]} placeholder="ft" placeholderTextColor="#333" keyboardType="numeric" onChangeText={setFt} />
                <TextInput style={[styles.input, { width: 60, borderBottomColor: fadeColor }]} placeholder="in" placeholderTextColor="#333" keyboardType="numeric" onChangeText={setInche} />
              </View>
            ) : ( <TextInput style={[styles.input, { borderBottomColor: fadeColor }]} placeholder="cm" placeholderTextColor="#333" keyboardType="numeric" onChangeText={setHeightCm} /> )}
            <TextInput style={[styles.input, { borderBottomColor: fadeColor }]} placeholder="Weight kg" placeholderTextColor="#333" keyboardType="numeric" value={weight} onChangeText={setWeight} />
            <TouchableOpacity style={[styles.mainBtn, { backgroundColor: themeColor }]} onPress={calculate}><Text style={styles.btnText}>ANALYZE REPORT</Text></TouchableOpacity>
          </View>
        ) : (
          <View style={styles.content}>
            <View style={[styles.bmiCircle, { borderColor: result.glow }]}>
              <Text style={[styles.bmiBig, { color: result.glow }]}>{result.bmi}</Text>
              <Text style={[styles.catText, { color: result.glow }]}>{result.category.toUpperCase()}</Text>
            </View>

            <View style={styles.targetCard}>
              <Text style={styles.targetLabel}>TARGET HEALTHY WEIGHT</Text>
              <Text style={[styles.targetVal, { color: result.glow }]}>{result.target} KG</Text>
            </View>

            <View style={styles.infoTable}>
              <Text style={styles.tableTitle}>BMI REFERENCE GUIDE</Text>
              {[
                { label: 'Underweight', range: '< 18.5', match: result.bmi < 18.5 },
                { label: 'Healthy ✨', range: '18.5 – 24.9', match: result.bmi >= 18.5 && result.bmi < 25 },
                { label: 'Overweight', range: '25.0 – 29.9', match: result.bmi >= 25 && result.bmi < 30 },
                { label: 'Obese', range: '> 30.0', match: result.bmi >= 30 }
              ].map((row, i) => (
                <View key={i} style={[styles.tableRow, row.match && { backgroundColor: result.glow + '22', borderColor: result.glow, borderWidth: 1 }]}>
                  <Text style={[styles.tableLabel, row.match && { color: result.glow, fontWeight: 'bold' }]}>{row.label}</Text>
                  <Text style={[styles.tableVal, row.match && { color: result.glow }]}>{row.range}</Text>
                </View>
              ))}
            </View>

            {/* NEW VISIBLE ADAPTIVE BUTTON */}
            <TouchableOpacity 
              style={[styles.backBtnAction, { borderColor: result.glow }]} 
              onPress={() => setPage(0)}
            >
              <Text style={[styles.backBtnText, { color: result.glow }]}>START NEW JOURNEY</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#050505' },
  header: { marginTop: 70, alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '900', letterSpacing: 1 },
  scroll: { flexGrow: 1, justifyContent: 'center' },
  content: { alignItems: 'center', paddingHorizontal: 40 },
  genderContainer: { flexDirection: 'row', marginBottom: 25, backgroundColor: '#000', borderRadius: 15, padding: 5, borderWidth: 1 },
  genderBtn: { paddingVertical: 10, paddingHorizontal: 30, borderRadius: 12 },
  genderText: { color: '#444', fontWeight: 'bold', fontSize: 12 },
  input: { width: 140, height: 50, borderBottomWidth: 1, textAlign: 'center', fontSize: 18, marginBottom: 20, color: '#FFF' },
  toggleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  toggleText: { color: '#333', fontSize: 10, marginLeft: 10, fontWeight: 'bold' },
  row: { flexDirection: 'row' },
  mainBtn: { width: '100%', height: 55, borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  btnText: { color: '#000', fontWeight: '900', fontSize: 13, letterSpacing: 2 },
  bmiCircle: { width: 170, height: 170, borderRadius: 85, borderWidth: 1, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  bmiBig: { fontSize: 60, fontWeight: '900' },
  catText: { fontSize: 11, fontWeight: 'bold', letterSpacing: 3, marginTop: -5 },
  targetCard: { backgroundColor: '#111', width: '100%', padding: 15, borderRadius: 20, alignItems: 'center', marginBottom: 20 },
  targetLabel: { color: '#444', fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
  targetVal: { fontSize: 22, fontWeight: '900', marginTop: 5 },
  infoTable: { width: '100%', backgroundColor: '#0A0A0A', borderRadius: 20, padding: 10 },
  tableTitle: { color: '#222', fontSize: 9, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  tableRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, paddingHorizontal: 15, borderRadius: 12, marginBottom: 5 },
  tableLabel: { color: '#555', fontSize: 13 },
  tableVal: { color: '#555', fontSize: 13 },
  // RE-DESIGNED BACK BUTTON
  backBtnAction: { marginTop: 30, width: '100%', height: 50, borderRadius: 12, borderWidth: 1.5, justifyContent: 'center', alignItems: 'center' },
  backBtnText: { fontWeight: '900', fontSize: 12, letterSpacing: 2 }
});