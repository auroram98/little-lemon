import * as React from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, Pressable, Image } from 'react-native';

const CATEGORIES = ['Starters', 'Mains', 'Desserts', 'Drinks'];
const MENU = [
  { id: '1', title: 'Greek Salad', price: '$12.99', category: 'Starters' },
  { id: '2', title: 'Bruschetta', price: '$5.99', category: 'Starters' },
  { id: '3', title: 'Grilled Chicken', price: '$14.99', category: 'Mains' },
  { id: '4', title: 'Pasta Primavera', price: '$13.99', category: 'Mains' },
  { id: '5', title: 'Lemon Dessert', price: '$4.99', category: 'Desserts' },
  { id: '6', title: 'Iced Tea', price: '$2.99', category: 'Drinks' }
];

const HomeScreen = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const [query, setQuery] = React.useState('');

  const filteredMenu = MENU.filter((item) => {
    const matchesQuery = item.title.toLowerCase().includes(query.trim().toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesQuery && matchesCategory;
  });

  return (
    <View style={styles.screenContainer}>
      <View style={styles.header}>
        <Text style={styles.brand}>Little Lemon</Text>
        <Pressable onPress={() => navigation.navigate('Profile')} style={styles.profileButton}>
          <Text style={styles.profileButtonText}>Profile</Text>
        </Pressable>
      </View>

      <View style={styles.hero}>
        <Image
          source={require('../assets/little-lemon-logo.png')}
          style={styles.brandLogo}
          resizeMode="contain"
        />
        <Text style={styles.heroText}>We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search menu"
          value={query}
          onChangeText={setQuery}
        />
      </View>

      <View style={styles.categories}>
        <FlatList
          data={['All', ...CATEGORIES]}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => setSelectedCategory(item)}
              style={[styles.categoryPill, selectedCategory === item && styles.categoryPillSelected]}
            >
              <Text style={[styles.categoryText, selectedCategory === item && styles.categoryTextSelected]}>{item}</Text>
            </Pressable>
          )}
        />
      </View>

      <FlatList
        contentContainerStyle={styles.menuListContent}
        data={filteredMenu}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.menuItem}>
            <Text style={styles.menuItemTitle}>{item.title}</Text>
            <Text style={styles.menuItemPrice}>{item.price}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screenContainer: { flex: 1, backgroundColor: '#fff' },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  brand: { fontSize: 22, fontWeight: '800' },
  profileButton: { paddingHorizontal: 12, paddingVertical: 6, backgroundColor: '#495E57', borderRadius: 6 },
  profileButtonText: { color: '#fff', fontWeight: '600' },
  hero: { paddingHorizontal: 16, paddingBottom: 12 },
  brandLogo: { width: 80, height: 80, alignSelf: 'flex-start', marginBottom: 8 },
  heroText: { fontSize: 14, color: '#333', marginBottom: 8, lineHeight: 20 },
  searchInput: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#fff' },
  categories: { paddingVertical: 12, paddingLeft: 12 },
  categoryPill: { paddingHorizontal: 12, paddingVertical: 6, borderWidth: 1, borderColor: '#ccc', borderRadius: 16, marginRight: 8 },
  categoryPillSelected: { backgroundColor: '#495E57', borderColor: '#495E57' },
  categoryText: { color: '#333' },
  categoryTextSelected: { color: '#fff', fontWeight: '600' },
  menuListContent: { paddingHorizontal: 12, paddingBottom: 16 },
  menuItem: { paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  menuItemTitle: { fontSize: 16, color: '#333' },
  menuItemPrice: { fontWeight: '700', color: '#495E57' }
});

export default HomeScreen;


