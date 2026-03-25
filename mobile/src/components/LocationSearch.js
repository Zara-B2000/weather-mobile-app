import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Keyboard,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { searchCities } from '../services/weatherApi';

export default function LocationSearch({ onLocationSelect, currentLocation }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    const timer = setTimeout(async () => {
      const data = await searchCities(query);
      setResults(data);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = useCallback(
    (location) => {
      onLocationSelect(location);
      setQuery('');
      setResults([]);
      setIsOpen(false);
      Keyboard.dismiss();
    },
    [onLocationSelect]
  );

  const clearSearch = () => {
    setQuery('');
    setResults([]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <Ionicons name="search" size={18} color="rgba(255,255,255,0.5)" style={styles.searchIcon} />
        <TextInput
          style={styles.input}
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search for a city..."
          placeholderTextColor="rgba(255,255,255,0.4)"
          returnKeyType="search"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={clearSearch} style={styles.clearBtn}>
            <Ionicons name="close" size={18} color="rgba(255,255,255,0.5)" />
          </TouchableOpacity>
        )}
        {isLoading && (
          <Ionicons name="reload" size={16} color="rgba(255,255,255,0.5)" style={styles.loadingIcon} />
        )}
      </View>

      {currentLocation && !isOpen && (
        <View style={styles.currentLocation}>
          <Ionicons name="location" size={14} color="rgba(255,255,255,0.7)" />
          <Text style={styles.currentLocationText}>
            {currentLocation.name}, {currentLocation.country}
          </Text>
        </View>
      )}

      {isOpen && results.length > 0 && (
        <View style={styles.dropdown}>
          {results.map((location, index) => (
            <TouchableOpacity
              key={`${location.name}-${location.lat}-${location.lon}-${index}`}
              onPress={() => handleSelect(location)}
              style={styles.resultItem}
            >
              <Ionicons name="location" size={18} color="rgba(255,255,255,0.5)" />
              <View>
                <Text style={styles.resultName}>{location.name}</Text>
                <Text style={styles.resultCountry}>
                  {location.state ? `${location.state}, ` : ''}
                  {location.country}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {isOpen && query.length >= 2 && results.length === 0 && !isLoading && (
        <View style={styles.dropdown}>
          <View style={styles.noResults}>
            <Text style={styles.noResultsText}>No locations found</Text>
            <Text style={styles.noResultsHint}>Try a different search term</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    zIndex: 50,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 46,
    color: '#fff',
    fontSize: 15,
  },
  clearBtn: {
    padding: 4,
  },
  loadingIcon: {
    marginLeft: 4,
  },
  currentLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 8,
  },
  currentLocationText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    fontWeight: '500',
  },
  dropdown: {
    position: 'absolute',
    top: 54,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(30,30,60,0.92)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  resultName: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
  },
  resultCountry: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    marginTop: 1,
  },
  noResults: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  noResultsText: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 14,
  },
  noResultsHint: {
    color: 'rgba(255,255,255,0.35)',
    fontSize: 12,
    marginTop: 4,
  },
});
