import React, { useState, useEffect } from 'react';
import {
  StyleSheet, Text, View, ScrollView, TouchableOpacity,
  TextInput, SafeAreaView, StatusBar
} from 'react-native';
import Svg, { Path, Circle, Line, G } from 'react-native-svg';

const QUOTES = [
  "Disiplin, motivasyon bittiğinde devreye giren güçtür.",
  "Bugün döktüğün ter, yarınki gücündür.",
  "Sınırların sadece zihnindedir. Bir tekrar daha!",
  "Mükemmel olmana gerek yok, sadece dünden iyi ol."
];

const TEMPLATES = {
  yagYakimi: {
    name: "Yağ Yakımı",
    targetCal: 1850,
    workouts: [
      { id: '1', name: 'Şınav (Push-up)', sets: '4', reps: '15', type: 'pushup', done: false },
      { id: '2', name: 'Squat', sets: '4', reps: '20', type: 'squat', done: false },
      { id: '3', name: 'Mekik (Crunch)', sets: '3', reps: '25', type: 'crunch', done: false }
    ],
    meals: [
      { id: '1', name: 'Yulaf + 3 Yumurta Beyazı', cal: 380 },
      { id: '2', name: 'Izgara Tavuk + Salata', cal: 450 }
    ]
  },
  kasKazanimi: {
    name: "Kas Kazanımı",
    targetCal: 2700,
    workouts: [
      { id: '1', name: 'Dumbbell Curl', sets: '4', reps: '12', type: 'curl', done: false },
      { id: '2', name: 'Şınav (Push-up)', sets: '4', reps: '15', type: 'pushup', done: false },
      { id: '3', name: 'Squat', sets: '4', reps: '12', type: 'squat', done: false }
    ],
    meals: [
      { id: '1', name: '4 Tam Yumurta + Tam Buğday Ekmek', cal: 550 },
      { id: '2', name: '200g Kırmızı Et + Pirinç Pilavı', cal: 780 }
    ]
  }
};

// Çizgi Roman / Vektör Stili Sporcu İllüstrasyonu
const AthleteIllustration = ({ type, gender, frame }) => {
  const isFemale = gender === 'female';
  const offset = frame === 1 ? -10 : 0;

  return (
    <Svg width="180" height="150" viewBox="0 0 200 170">
      {/* Arka Plan Vurgu Dairesi */}
      <Circle cx="100" cy="85" r="70" fill="#0f172a" stroke="#1d4ed8" strokeWidth="2" />

      {type === 'curl' && (
        <G>
          {/* Kafa & Saç */}
          <Circle cx="95" cy="36" r="14" fill="#f8fafc" stroke="#000" strokeWidth="3.5" />
          <Path d={isFemale ? "M81,34 Q95,16 109,34 L118,52 L106,46 Z" : "M81,34 Q95,18 109,32 L107,26 L83,28 Z"} fill="#000" />
          {/* Gövde (Kas Gölgeli) */}
          <Path d={isFemale ? "M82,52 L108,52 L103,95 L87,95 Z" : "M76,52 L114,52 L106,98 L84,98 Z"} fill="#f8fafc" stroke="#000" strokeWidth="3.5" />
          {/* Spor Kıyafet (Mavi-Siyah) */}
          {isFemale && <Path d="M81,53 L109,53 L106,70 L84,70 Z" fill="#090d16" stroke="#000" strokeWidth="2.5" />}
          <Path d="M84,95 L106,95 L108,135 L82,135 Z" fill="#090d16" stroke="#000" strokeWidth="3" />
          <Line x1="84" y1="95" x2="106" y2="95" stroke="#2563eb" strokeWidth="4" />
          {/* Karın Kası Çizgileri */}
          <Line x1="95" y1="72" x2="95" y2="90" stroke="#000" strokeWidth="2" />
          <Line x1="89" y1="78" x2="101" y2="78" stroke="#000" strokeWidth="1.8" />
          <Line x1="89" y1="85" x2="101" y2="85" stroke="#000" strokeWidth="1.8" />
          {/* Hareketli Kol ve Dambıl */}
          <Path
            d={frame === 0 ? "M110,56 L124,84 L126,112" : "M110,56 L124,84 L112,58"}
            fill="none" stroke="#f8fafc" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round"
          />
          <Path
            d={frame === 0 ? "M110,56 L124,84 L126,112" : "M110,56 L124,84 L112,58"}
            fill="none" stroke="#000" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"
          />
          {/* Mavi Bileklik & Dambıl */}
          <Circle cx={frame === 0 ? 126 : 112} cy={frame === 0 ? 112 : 58} r="7" fill="#2563eb" stroke="#000" strokeWidth="2.5" />
        </G>
      )}

      {type === 'squat' && (
        <G transform={`translate(0, ${frame === 1 ? 18 : 0})`}>
          <Circle cx="100" cy="34" r="14" fill="#f8fafc" stroke="#000" strokeWidth="3.5" />
          <Path d={isFemale ? "M86,32 Q100,15 114,32 L122,48 Z" : "M86,32 Q100,18 114,32 Z"} fill="#000" />
          <Path d="M82,50 L118,50 L112,92 L88,92 Z" fill="#f8fafc" stroke="#000" strokeWidth="3.5" />
          {isFemale && <Path d="M82,50 L118,50 L115,68 L85,68 Z" fill="#090d16" />}
          {/* Bacaklar */}
          <Path d={frame === 0 ? "M88,92 L84,142 M112,92 L116,142" : "M88,92 L68,116 L84,142 M112,92 L132,116 L116,142"}
            fill="none" stroke="#090d16" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="86" y1="92" x2="114" y2="92" stroke="#2563eb" strokeWidth="4" />
        </G>
      )}

      {(type === 'pushup' || type === 'crunch') && (
        <G transform={`translate(0, ${offset})`}>
          <Circle cx="145" cy="92" r="13" fill="#f8fafc" stroke="#000" strokeWidth="3.5" />
          <Path d="M133,88 Q145,75 157,88 Z" fill="#000" />
          <Path d="M45,112 L132,96 L130,112 L45,122 Z" fill="#f8fafc" stroke="#000" strokeWidth="3.5" />
          <Path d="M45,112 L88,104 L88,118 L45,122 Z" fill="#090d16" />
          <Line x1="88" y1="104" x2="88" y2="118" stroke="#2563eb" strokeWidth="4" />
          <Line x1="128" y1="110" x2="128" y2={frame === 1 ? 132 : 142} stroke="#f8fafc" strokeWidth="9" strokeLinecap="round" />
          <Line x1="128" y1="110" x2="128" y2={frame === 1 ? 132 : 142} stroke="#000" strokeWidth="3" strokeLinecap="round" />
          <Line x1="30" y1="144" x2="170" y2="144" stroke="#2563eb" strokeWidth="3" />
        </G>
      )}
    </Svg>
  );
};

export default function App() {
  const [tab, setTab] = useState('workout');
  const [gender, setGender] = useState('male');
  const [frame, setFrame] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);

  const [workouts, setWorkouts] = useState(TEMPLATES.kasKazanimi.workouts);
  const [meals, setMeals] = useState(TEMPLATES.kasKazanimi.meals);
  const [targetCal, setTargetCal] = useState(2500);
  const [water, setWater] = useState(1.5);
  const [weights, setWeights] = useState([78.5, 78.0, 77.4, 77.1]);

  const [selectedEx, setSelectedEx] = useState(TEMPLATES.kasKazanimi.workouts[0]);
  const [newExName, setNewExName] = useState('');
  const [newExSets, setNewExSets] = useState('3');
  const [newExReps, setNewExReps] = useState('12');

  const [newMealName, setNewMealName] = useState('');
  const [newMealCal, setNewMealCal] = useState('');
  const [newWeight, setNewWeight] = useState('');

  useEffect(() => {
    const timer = setInterval(() => setFrame(f => (f === 0 ? 1 : 0)), 700);
    return () => clearInterval(timer);
  }, []);

  const totalCal = meals.reduce((sum, m) => sum + Number(m.cal || 0), 0);

  const addWorkout = () => {
    if (!newExName.trim()) return;
    const item = {
      id: Date.now().toString(),
      name: newExName,
      sets: newExSets || '3',
      reps: newExReps || '12',
      type: 'curl',
      done: false
    };
    setWorkouts([...workouts, item]);
    setNewExName('');
  };

  const addMeal = () => {
    if (!newMealName.trim() || !newMealCal) return;
    setMeals([...meals, { id: Date.now().toString(), name: newMealName, cal: Number(newMealCal) }]);
    setNewMealName('');
    setNewMealCal('');
  };

  const applyTemplate = (key) => {
    const t = TEMPLATES[key];
    setWorkouts(t.workouts);
    setMeals(t.meals);
    setTargetCal(t.targetCal);
    setSelectedEx(t.workouts[0]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#050811" />

      {/* Üst Başlık */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>PROFIT <Text style={styles.blue}>TRACKER</Text></Text>
          <TouchableOpacity onPress={() => setQuoteIdx((quoteIdx + 1) % QUOTES.length)}>
            <Text style={styles.quote}>"{QUOTES[quoteIdx]}"</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.genderRow}>
          <TouchableOpacity
            style={[styles.genderBtn, gender === 'male' && styles.activeBtn]}
            onPress={() => setGender('male')}>
            <Text style={styles.btnText}>Erkek</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.genderBtn, gender === 'female' && styles.activeBtn]}
            onPress={() => setGender('female')}>
            <Text style={styles.btnText}>Kadın</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Hazır Şablon Seçici */}
      <View style={styles.templateRow}>
        <TouchableOpacity style={styles.tplBtn} onPress={() => applyTemplate('yagYakimi')}>
          <Text style={styles.tplText}>⚡ Yağ Yakımı Şablonu</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tplBtn} onPress={() => applyTemplate('kasKazanimi')}>
          <Text style={styles.tplText}>💪 Kas Kazanımı Şablonu</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {tab === 'workout' && (
          <View>
            {/* Animasyon Kartı */}
            <View style={styles.cardCenter}>
              <Text style={styles.cardTitle}>{selectedEx?.name || 'Egzersiz Seç'}</Text>
              <AthleteIllustration type={selectedEx?.type || 'curl'} gender={gender} frame={frame} />
              <Text style={styles.subText}>Hareketi incelemek için listeden egzersize dokun</Text>
            </View>

            {/* Yeni Hareket Ekleme */}
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Kendi Hareketini Ekle</Text>
              <TextInput
                style={styles.input}
                placeholder="Hareket adı (örn: Bench Press)"
                placeholderTextColor="#64748b"
                value={newExName}
                onChangeText={setNewExName}
              />
              <View style={styles.row}>
                <TextInput
                  style={[styles.input, { flex: 1, marginRight: 6 }]}
                  placeholder="Set"
                  placeholderTextColor="#64748b"
                  keyboardType="numeric"
                  
