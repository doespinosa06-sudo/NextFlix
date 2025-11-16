import { usePreferences } from '@/contexts/PreferencesContext';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Dimensions, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';

const screenWidth = Dimensions.get('window').width;

export default function AccountScreen() {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string[]>([]);
  const { selectedMaturity, setSelectedMaturity, selectedGenres, setSelectedGenres, selectedMediaType, setSelectedMediaType } = usePreferences();
  const [expandedDropdown, setExpandedDropdown] = useState<string | null>(null);
  
  const [username, setUsername] = useState("user123");
  const [password, setPassword] = useState("password123");
  const [email, setEmail] = useState("user@example.com");
  const [phone, setPhone] = useState("+1 (555) 123-4567");
  const [editingField, setEditingField] = useState<string | null>(null);
  const [tempValue, setTempValue] = useState("");

  const languageOptions = ["English"];
  const maturityOptions = ["G", "PG", "PG-13", "R"];
  const genreOptions = ["Action", "Comedy", "Drama", "Horror", "Romance", "Sci-Fi", "Thriller"];
  const mediaTypeOptions = ["Movie", "TV"];

  const handleEditPress = (field: string) => {
    setEditingField(field);
    if (field === "username") setTempValue(username);
    else if (field === "password") setTempValue(password);
    else if (field === "email") setTempValue(email);
    else if (field === "phone") setTempValue(phone);
  };

  const handleSave = () => {
    if (editingField === "username") setUsername(tempValue);
    else if (editingField === "password") setPassword(tempValue);
    else if (editingField === "email") setEmail(tempValue);
    else if (editingField === "phone") setPhone(tempValue);
    setEditingField(null);
    setTempValue("");
  };

  const handleCancel = () => {
    setEditingField(null);
    setTempValue("");
  };

  const toggleDropdown = (dropdown: string) => {
    setExpandedDropdown(expandedDropdown === dropdown ? null : dropdown);
  };

  const toggleSelection = (category: string, option: string) => {
    if (category === "language") {
      setSelectedLanguage(prev =>
        prev.includes(option) ? prev.filter(item => item !== option) : [...prev, option]
      );
    } else if (category === "maturity") {
      setSelectedMaturity(prev =>
        prev.includes(option) ? prev.filter(item => item !== option) : [...prev, option]
      );
    } else if (category === "genres") {
      setSelectedGenres(prev =>
        prev.includes(option) ? prev.filter(item => item !== option) : [...prev, option]
      );
    } else if (category === "mediaType") {
      setSelectedMediaType(prev =>
        prev.includes(option) ? prev.filter(item => item !== option) : [...prev, option]
      );
    }
  };

  const getDisplayText = (selections: string[], defaultText: string) => {
    return selections.length > 0 ? selections.join(", ") : defaultText;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.account}>Account</Text>
      </View>
      <View style={styles.lineContainer}>
        <View style={styles.line} />
      </View>
      <ScrollView style={styles.scrollContainer}>
        <Text style={styles.contentText}>Account Information</Text>
        
        <View style={styles.infoSection}>
          <Text style={styles.label}>Username:</Text>
          <View style={styles.valueContainer}>
            <Text style={styles.value}>{username}</Text>
            <Pressable 
              style={({ pressed }) => [
                styles.editButton,
                pressed && { opacity: 0.6 }
              ]}
              onPress={() => handleEditPress("username")}
            >
              <Ionicons name="pencil" size={16} color="#000000" />
            </Pressable>
          </View>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.label}>Password:</Text>
          <View style={styles.valueContainer}>
            <Text style={styles.value}>••••••••</Text>
            <Pressable 
              style={({ pressed }) => [
                styles.editButton,
                pressed && { opacity: 0.6 }
              ]}
              onPress={() => handleEditPress("password")}
            >
              <Ionicons name="pencil" size={16} color="#000000" />
            </Pressable>
          </View>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.label}>Email:</Text>
          <View style={styles.valueContainer}>
            <Text style={styles.value}>{email}</Text>
            <Pressable 
              style={({ pressed }) => [
                styles.editButton,
                pressed && { opacity: 0.6 }
              ]}
              onPress={() => handleEditPress("email")}
            >
              <Ionicons name="pencil" size={16} color="#000000" />
            </Pressable>
          </View>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.label}>Phone:</Text>
          <View style={styles.valueContainer}>
            <Text style={styles.value}>{phone}</Text>
            <Pressable 
              style={({ pressed }) => [
                styles.editButton,
                pressed && { opacity: 0.6 }
              ]}
              onPress={() => handleEditPress("phone")}
            >
              <Ionicons name="pencil" size={16} color="#000000" />
            </Pressable>
          </View>
        </View>

        <View style={[styles.infoSection, { marginTop: 12 }]}>
          <Text style={styles.label}>Two Factor Authentication:</Text>
          <Switch
            value={twoFactorEnabled}
            onValueChange={setTwoFactorEnabled}
            trackColor={{ false: "#ccc", true: "#a8e8af" }}
            thumbColor={twoFactorEnabled ? "#1a4214" : "#fff"}
          />
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.label}>2FA Email:</Text>
          <Text style={styles.value}>user@example.com</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.headerRow}>
          <Text style={styles.contentText}>Preferences</Text>
        </View>

        <View style={styles.preferenceSection}>
          <View style={styles.infoSection}>
            <Text style={styles.label}>Language:</Text>
            <Pressable 
              style={({ pressed }) => [
                styles.dropdownContainer,
                pressed && { opacity: 0.6 }
              ]}
              onPress={() => toggleDropdown("language")}
            >
              <Text style={styles.dropdownText}>{getDisplayText(selectedLanguage, "English")}</Text>
              <Ionicons name="chevron-down" size={16} color="#1a4214" />
            </Pressable>
          </View>
        </View>

        <View style={styles.preferenceSection}>
          <View style={styles.infoSection}>
            <Text style={styles.label}>Maturity:</Text>
            <Pressable 
              style={({ pressed }) => [
                styles.dropdownContainer,
                pressed && { opacity: 0.6 }
              ]}
              onPress={() => toggleDropdown("maturity")}
            >
              <Text style={styles.dropdownText}>{getDisplayText(selectedMaturity, "All Ages")}</Text>
              <Ionicons name="chevron-down" size={16} color="#1a4214" />
            </Pressable>
          </View>
        </View>

        <View style={styles.preferenceSection}>
          <View style={styles.infoSection}>
            <Text style={styles.label}>Genre(s):</Text>
            <Pressable 
              style={({ pressed }) => [
                styles.dropdownContainer,
                pressed && { opacity: 0.6 }
              ]}
              onPress={() => toggleDropdown("genres")}
            >
              <Text style={styles.dropdownText}>{getDisplayText(selectedGenres, "All Genres")}</Text>
              <Ionicons name="chevron-down" size={16} color="#1a4214" />
            </Pressable>
          </View>
        </View>

        <View style={styles.preferenceSection}>
          <View style={styles.infoSection}>
            <Text style={styles.label}>Media Type:</Text>
            <Pressable 
              style={({ pressed }) => [
                styles.dropdownContainer,
                pressed && { opacity: 0.6 }
              ]}
              onPress={() => toggleDropdown("mediaType")}
            >
              <Text style={styles.dropdownText}>{getDisplayText(selectedMediaType, "All")}</Text>
              <Ionicons name="chevron-down" size={16} color="#1a4214" />
            </Pressable>
          </View>
        </View>
        <View style={{ height: 80 }} />
      </ScrollView>

      <View style={styles.logoutContainer}>
        <Pressable 
          style={({ pressed }) => [
            styles.logoutButton,
            pressed && { opacity: 0.6 }
          ]}
          onPress={() => console.log("Logging out...")}
        >
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
      </View>

      {expandedDropdown && (
        <>
          <Pressable style={styles.backdrop} onPress={() => setExpandedDropdown(null)} />
          <View style={styles.filterTabContainer}>
            <View style={styles.filterTab}>
              {expandedDropdown === "language" && (
                <>
                  <Text style={styles.tabTitle}>Language</Text>
                  <View style={styles.tagContainer}>
                    {languageOptions.map((option) => (
                      <Pressable
                        key={option}
                        style={[styles.tagButton, selectedLanguage.includes(option) && styles.tagButtonSelected]}
                        onPress={() => toggleSelection("language", option)}
                      >
                        <Text style={[styles.tagText, selectedLanguage.includes(option) && styles.tagTextSelected]}>
                          {option}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </>
              )}
              {expandedDropdown === "maturity" && (
                <>
                  <Text style={styles.tabTitle}>Maturity Rating</Text>
                  <View style={styles.tagContainer}>
                    {maturityOptions.map((option) => (
                      <Pressable
                        key={option}
                        style={[styles.tagButton, selectedMaturity.includes(option) && styles.tagButtonSelected]}
                        onPress={() => toggleSelection("maturity", option)}
                      >
                        <Text style={[styles.tagText, selectedMaturity.includes(option) && styles.tagTextSelected]}>
                          {option}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </>
              )}
              {expandedDropdown === "genres" && (
                <>
                  <Text style={styles.tabTitle}>Genres</Text>
                  <View style={styles.tagContainer}>
                    {genreOptions.map((option) => (
                      <Pressable
                        key={option}
                        style={[styles.tagButton, selectedGenres.includes(option) && styles.tagButtonSelected]}
                        onPress={() => toggleSelection("genres", option)}
                      >
                        <Text style={[styles.tagText, selectedGenres.includes(option) && styles.tagTextSelected]}>
                          {option}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </>
              )}
              {expandedDropdown === "mediaType" && (
                <>
                  <Text style={styles.tabTitle}>Media Type</Text>
                  <View style={styles.tagContainer}>
                    {mediaTypeOptions.map((option) => (
                      <Pressable
                        key={option}
                        style={[styles.tagButton, selectedMediaType.includes(option) && styles.tagButtonSelected]}
                        onPress={() => toggleSelection("mediaType", option)}
                      >
                        <Text style={[styles.tagText, selectedMediaType.includes(option) && styles.tagTextSelected]}>
                          {option}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </>
              )}
            </View>
          </View>
        </>
      )}

      {editingField && (
        <>
          <Pressable style={styles.backdrop} onPress={handleCancel} />
          <View style={styles.editModalContainer}>
            <View style={styles.editModal}>
              <Text style={styles.editModalTitle}>
                Edit {editingField.charAt(0).toUpperCase() + editingField.slice(1)}
              </Text>
              <TextInput
                style={styles.editInput}
                value={tempValue}
                onChangeText={setTempValue}
                placeholder={`Enter ${editingField}`}
                placeholderTextColor="#999"
                secureTextEntry={editingField === "password"}
                autoFocus
              />
              <View style={styles.editModalButtons}>
                <Pressable 
                  style={({ pressed }) => [
                    styles.cancelButton,
                    pressed && { opacity: 0.6 }
                  ]}
                  onPress={handleCancel}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </Pressable>
                <Pressable 
                  style={({ pressed }) => [
                    styles.saveButton,
                    pressed && { opacity: 0.6 }
                  ]}
                  onPress={handleSave}
                >
                  <Text style={styles.saveButtonText}>Save</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#4e5e4f"
  },
  header: {
    flexDirection: "row",
    justifyContent: "flex-start",
    paddingHorizontal: 20,
    paddingTop: 20,
    alignItems: "flex-start",
  },
  account: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#c39e09"
  },
  lineContainer: {
    width: "100%",
    alignItems: "center",
    paddingVertical: 5,
  },
  line: {
    height: 3,
    width: screenWidth * 0.9,
    borderBottomWidth: 3,
    borderColor: '#c39e09',
  },
  scrollContainer: {
    flex: 1,
    paddingHorizontal: screenWidth * 0.06,
    paddingTop: 15,
  },
  contentText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#c39e09",
    marginBottom: 20,
  },
  infoSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 4,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#c39e09",
  },
  value: {
    fontSize: 16,
    color: "#c39e09",
  },
  valueContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  editButton: {
    padding: 4,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 20,
  },
  dropdownContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#d3ffcf",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 50,
    width: screenWidth * 0.4,
  },
  dropdownText: {
    fontSize: 16,
    color: "#000000",
  },
  preferenceSection: {
    marginBottom: 8,
  },
  backdrop: {
    position: "absolute",
    top: 70,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    zIndex: 999,
  },
  filterTabContainer: {
    position: "absolute",
    top: 80,
    right: 10,
    width: screenWidth - 20,
    zIndex: 1000,
  },
  filterTab: {
    backgroundColor: "#65aa60",
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 120,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  tabTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#d3ffcf",
    marginBottom: 10,
  },
  tagContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 10,
  },
  tagButton: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#d3ffcf",
  },
  tagButtonSelected: {
    backgroundColor: "#c39e09",
    borderColor: "#c39e09",
  },
  tagText: {
    color: "#d3ffcf",
    fontSize: 12,
    fontWeight: "500",
  },
  tagTextSelected: {
    color: "#1a4214",
    fontWeight: "600",
  },
  logoutContainer: {
    position: "absolute",
    bottom: 10,
    left: 0,
    right: 0,
    paddingHorizontal: screenWidth * 0.06,
    paddingVertical: 0,
    backgroundColor: "#4e5e4f",
  },
  logoutButton: {
    backgroundColor: "#d3ffcf",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a4214",
  },
  editModalContainer: {
    position: "absolute",
    top: 150,
    left: 20,
    right: 20,
    zIndex: 1000,
  },
  editModal: {
    backgroundColor: "#65aa60",
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  editModalTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#d3ffcf",
    marginBottom: 15,
  },
  editInput: {
    backgroundColor: "#a8e8a4",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: "#4e5e4f",
    marginBottom: 15,
  },
  editModalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#d3ffcf",
  },
  cancelButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#d3ffcf",
  },
  saveButton: {
    flex: 1,
    backgroundColor: "#c39e09",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  saveButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1a4214",
  },
  divider: {
    height: 1,
    backgroundColor: "#c39e09",
    width: "100%",
  },
});
