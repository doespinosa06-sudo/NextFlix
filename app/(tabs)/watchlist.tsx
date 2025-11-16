import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Dimensions, Image, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from "react-native";

const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

const movieTitles = [
  "The Incredibles",
  "Inception",
  "The Dark Knight",
  "Interstellar",
  "Pulp Fiction",
  "The Shawshank Redemption",
  "Forrest Gump",
  "The Matrix",
  "Gladiator",
  "Avatar",
];

const getMovieData = (index: number) => {
  const movies = [
    { description: "A superhero family must work together to save the world from destruction while keeping their powers a secret.", rating: "8.0/10", genre: "Action, Adventure", year: "2004" },
    { description: "A skilled thief leads a team through a dream-sharing technology to pull off an impossible heist.", rating: "8.8/10", genre: "Sci-Fi, Thriller", year: "2010" },
    { description: "Batman must stop a criminal mastermind known as The Joker who spreads chaos throughout Gotham City.", rating: "9.0/10", genre: "Action, Crime", year: "2008" },
    { description: "A team of astronauts travels through a wormhole near Saturn in search of a new habitable planet.", rating: "8.6/10", genre: "Sci-Fi, Drama", year: "2014" },
    { description: "The lives of two mob hit men, a boxer, a gangster and his wife intertwine in four tales of violence.", rating: "8.9/10", genre: "Crime, Drama", year: "1994" },
    { description: "Two imprisoned men bond over years, finding solace and eventual redemption through acts of common decency.", rating: "9.3/10", genre: "Drama", year: "1994" },
    { description: "The life story of a man with a low IQ who achieves extraordinary things and meets famous historical figures.", rating: "8.8/10", genre: "Drama, Romance", year: "1994" },
    { description: "A computer hacker discovers the true nature of his reality and his role in the war against its controllers.", rating: "8.7/10", genre: "Sci-Fi, Action", year: "1999" },
    { description: "A former Roman General, sold into slavery, rises up against the Empire in the arena.", rating: "8.5/10", genre: "Action, Drama", year: "2000" },
    { description: "A marine paraplegic infiltrates an alien world and discovers a stunning world with alien creatures.", rating: "7.8/10", genre: "Sci-Fi, Adventure", year: "2009" },
  ];
  return movies[index] || movies[0];
};

const movieImages = [
  require("@/assets/images/covers/incredibles.jpg"),
  require("@/assets/images/covers/inception.jpg"),
  require("@/assets/images/covers/darkKnight.jpg"),
  require("@/assets/images/covers/interstellar.jpg"),
  require("@/assets/images/covers/pulpFiction.jpg"),
  require("@/assets/images/covers/shawshankRedemption.jpg"),
  require("@/assets/images/covers/forrestGump.jpg"),
  require("@/assets/images/covers/matrix.jpg"),
  require("@/assets/images/covers/gladiator.jpg"),
  require("@/assets/images/covers/avatar.jpg"),
];

const Watchlist = () => {
    const [filterActive, setFilterActive] = useState(false);
    const [filterText, setFilterText] = useState("");
    const [selectedMovie, setSelectedMovie] = useState<number | null>(null);
    const [watchedMovies, setWatchedMovies] = useState<boolean[]>(Array(10).fill(false));
    const [selectedTags, setSelectedTags] = useState<string[]>([]);

    const genreOptions = ["Action", "Drama", "Sci-Fi", "Crime", "Thriller", "Adventure", "Romance"];
    const ratingOptions = ["8.0+", "8.5+", "9.0+"];
    const maturityOptions = ["G", "PG", "PG-13", "R"];
    const mediaTypeOptions = ["Movie", "TV"];
    const ageOptions = ["1990s", "2000s", "2010s", "2020s"];

    const handleTagToggle = (tag: string) => {
        if (selectedTags.includes(tag)) {
            setSelectedTags(selectedTags.filter(t => t !== tag));
        } else {
            setSelectedTags([...selectedTags, tag]);
        }
    };

    const getYearFromMovieIndex = (index: number) => {
        const year = getMovieData(index).year;
        const yearNum = parseInt(year);
        if (yearNum >= 1990 && yearNum < 2000) return "1990s";
        if (yearNum >= 2000 && yearNum < 2010) return "2000s";
        if (yearNum >= 2010 && yearNum < 2020) return "2010s";
        if (yearNum >= 2020) return "2020s";
        return "";
    };

    const movieMatchesFilters = (index: number): boolean => {
        if (selectedTags.length === 0) return true;

        const movieData = getMovieData(index);
        const movieGenres = movieData.genre.split(", ");
        const movieRating = parseFloat(movieData.rating);
        const movieEra = getYearFromMovieIndex(index);

        for (const tag of selectedTags) {
            // Check if tag is a genre
            if (movieGenres.includes(tag)) {
                continue;
            }
            // Check if tag is a rating filter
            if (tag.endsWith("+")) {
                const ratingThreshold = parseFloat(tag);
                if (movieRating >= ratingThreshold) {
                    continue;
                }
            }
            // Check if tag is an era
            if (tag === movieEra) {
                continue;
            }
            // If tag doesn't match, this movie doesn't match filters
            return false;
        }
        return true;
    };

    const getFilteredMovieIndices = () => {
        return Array.from({ length: 10 }).map((_, i) => i).filter(movieMatchesFilters);
    };

    const handleFilterPress = () => {
        setFilterActive(!filterActive);
    };

    const handleBackdropPress = () => {
        setFilterActive(false);
    };

    const handleMoviePress = (movieIndex: number) => {
        setSelectedMovie(movieIndex);
    };

    const handleMovieBackdropPress = () => {
        setSelectedMovie(null);
    };

    const handleWatchedToggle = (index: number) => {
        const newWatchedMovies = [...watchedMovies];
        newWatchedMovies[index] = !newWatchedMovies[index];
        setWatchedMovies(newWatchedMovies);
    };

    return (
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.watch}>Watch</Text>
            <Text style={styles.list}>list</Text>
            <Pressable 
              style={({ pressed }) => [
                styles.filterButton,
                pressed && { opacity: 0.6 }
              ]}
              onPress={handleFilterPress}
            >
              <Ionicons name="funnel" size={36} color={filterActive ? "#c39e09" : "#000000"} />
            </Pressable>
          </View>

          {filterActive && (
            <>
              <Pressable style={styles.backdrop} onPress={handleBackdropPress} />
              <View style={styles.filterTabContainer}>
                <View style={styles.filterTab}>
                  <TextInput
                    style={styles.textInput}
                    placeholder="Search for keywords..."
                    placeholderTextColor="#999"
                    value={filterText}
                    onChangeText={setFilterText}
                    autoFocus
                  />
                  <Text style={{marginTop: 15, marginBottom: 10, color: "#d3ffcf", fontSize: 14, fontWeight: "600"}}>Genre</Text>
                  <View style={styles.tagContainer}>
                    {genreOptions.map((genre) => (
                      <Pressable
                        key={genre}
                        style={({ pressed }) => [
                          styles.tagButton,
                          selectedTags.includes(genre) && styles.tagButtonSelected,
                          pressed && { opacity: 0.6 }
                        ]}
                        onPress={() => handleTagToggle(genre)}
                      >
                        <Text style={[
                          styles.tagText,
                          selectedTags.includes(genre) && styles.tagTextSelected
                        ]}>
                          {genre}
                        </Text>
                      </Pressable>
                    ))}
                  </View>

                  <Text style={{marginTop: 15, marginBottom: 10, color: "#d3ffcf", fontSize: 14, fontWeight: "600"}}>Rating</Text>
                  <View style={styles.tagContainer}>
                    {ratingOptions.map((rating) => (
                      <Pressable
                        key={rating}
                        style={({ pressed }) => [
                          styles.tagButton,
                          selectedTags.includes(rating) && styles.tagButtonSelected,
                          pressed && { opacity: 0.6 }
                        ]}
                        onPress={() => handleTagToggle(rating)}
                      >
                        <Text style={[
                          styles.tagText,
                          selectedTags.includes(rating) && styles.tagTextSelected
                        ]}>
                          {rating}
                        </Text>
                      </Pressable>
                    ))}
                  </View>

                  <Text style={{marginTop: 15, marginBottom: 10, color: "#d3ffcf", fontSize: 14, fontWeight: "600"}}>Maturity</Text>
                  <View style={styles.tagContainer}>
                    {maturityOptions.map((maturity) => (
                      <Pressable
                        key={maturity}
                        style={({ pressed }) => [
                          styles.tagButton,
                          selectedTags.includes(maturity) && styles.tagButtonSelected,
                          pressed && { opacity: 0.6 }
                        ]}
                        onPress={() => handleTagToggle(maturity)}
                      >
                        <Text style={[
                          styles.tagText,
                          selectedTags.includes(maturity) && styles.tagTextSelected
                        ]}>
                          {maturity}
                        </Text>
                      </Pressable>
                    ))}
                  </View>

                  <Text style={{marginTop: 15, marginBottom: 10, color: "#d3ffcf", fontSize: 14, fontWeight: "600"}}>Media Type</Text>
                  <View style={styles.tagContainer}>
                    {mediaTypeOptions.map((type) => (
                      <Pressable
                        key={type}
                        style={({ pressed }) => [
                          styles.tagButton,
                          selectedTags.includes(type) && styles.tagButtonSelected,
                          pressed && { opacity: 0.6 }
                        ]}
                        onPress={() => handleTagToggle(type)}
                      >
                        <Text style={[
                          styles.tagText,
                          selectedTags.includes(type) && styles.tagTextSelected
                        ]}>
                          {type}
                        </Text>
                      </Pressable>
                    ))}
                  </View>

                  <Text style={{marginTop: 15, marginBottom: 10, color: "#d3ffcf", fontSize: 14, fontWeight: "600"}}>Era</Text>
                  <View style={styles.tagContainer}>
                    {ageOptions.map((era) => (
                      <Pressable
                        key={era}
                        style={({ pressed }) => [
                          styles.tagButton,
                          selectedTags.includes(era) && styles.tagButtonSelected,
                          pressed && { opacity: 0.6 }
                        ]}
                        onPress={() => handleTagToggle(era)}
                      >
                        <Text style={[
                          styles.tagText,
                          selectedTags.includes(era) && styles.tagTextSelected
                        ]}>
                          {era}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </View>
              </View>
            </>
          )}

          <View style={styles.lineContainer}>
            <View style={styles.line} />
          </View>
          <ScrollView style={styles.scrollContainer}>
            <View style={styles.boxGrid}>
              {getFilteredMovieIndices().map((index) => (
                <Pressable
                  key={index}
                  style={({ pressed }) => [
                    styles.box,
                    pressed && { opacity: 0.6 }
                  ]}
                  onPress={() => handleMoviePress(index)}
                >
                  <Image
                    source={movieImages[index]}
                    style={styles.boxImage}
                  />
                </Pressable>
              ))}
            </View>
          </ScrollView>

          {selectedMovie !== null && (
            <>
              <Pressable style={styles.backdrop} onPress={handleMovieBackdropPress} />
              <View style={styles.movieTabContainer}>
                <View style={styles.movieTab}>
                  <View style={styles.movieTabContent}>
                    <Image
                      source={selectedMovie !== null ? movieImages[selectedMovie] : movieImages[0]}
                      style={styles.movieImage}
                    />
                    <View style={styles.movieInfo}>
                      <View style={styles.titleContainer}>
                        <Text style={styles.movieTitle}>{movieTitles[selectedMovie]}</Text>
                      </View>
                      <View style={styles.descriptionContainer}>
                        <Text style={styles.movieDescription}>
                          {selectedMovie !== null ? getMovieData(selectedMovie).description : ""}
                        </Text>
                      </View>
                      <View style={styles.watchedContainer}>
                        <Text style={styles.watchedLabel}>Seen?</Text>
                        <Switch
                          value={selectedMovie !== null ? watchedMovies[selectedMovie] : false}
                          onValueChange={(value) => {
                            if (selectedMovie !== null) {
                              handleWatchedToggle(selectedMovie);
                            }
                          }}
                          trackColor={{ false: "#ccc", true: "#a8e8af" }}
                          thumbColor={selectedMovie !== null && watchedMovies[selectedMovie] ? "#1a4214" : "#fff"}
                        />
                      </View>
                      <View style={styles.dividerLine} />
                      <Text style={styles.movieMeta}>Rating: {selectedMovie !== null ? getMovieData(selectedMovie).rating : ""}</Text>
                      <Text style={styles.movieMeta}>Genre: {selectedMovie !== null ? getMovieData(selectedMovie).genre : ""}</Text>
                      <Text style={styles.movieMeta}>Year: {selectedMovie !== null ? getMovieData(selectedMovie).year : ""}</Text>
                    </View>
                  </View>
                </View>
              </View>
            </>
          )}
        </View>
    )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#4e5e4f"
  },
  watch: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#1a4214"
  },
  list: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#c39e09"
  },
  header: {
    flexDirection: "row",
    justifyContent: "flex-start",
    paddingHorizontal: 20,
    paddingTop: 20,
    alignItems: "flex-start",
  },
  content: {
    flexDirection: "column",
    alignItems: "center",
  },
  lineContainer: {
    width: "100%",
    alignItems: "center",
    paddingVertical: 5,
  },
  line : {
    height: 1,
    width: screenWidth * 0.9,
    borderBottomWidth: 1,
    borderColor:'#557f50',
  },
  filterButton: {
    marginLeft: "auto",
    paddingTop: 10,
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
  textInput: {
    backgroundColor: "#a8e8a4",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: "#4e5e4f",
  },
  tab: {
    marginTop: 5,
    height: 1,
    width: screenWidth * 0.82,
    borderBottomWidth: 1,
    borderColor:'#d3ffcf',
  },
  scrollContainer: {
    flex: 1,
    paddingHorizontal: screenWidth * 0.06,
    paddingTop: 15,
  },
  boxGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingBottom: 20,
  },
  box: {
    width: screenWidth * 0.4,
    height: screenHeight * 0.275,
    borderRadius: 5,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#6b9d63",
    overflow: "hidden",
  },
  boxImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  boxText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    flexWrap: "wrap",
  },
  movieTabContainer: {
    position: "absolute",
    top: 150,
    left: 10,
    right: 10,
    zIndex: 1000,
  },
  movieTab: {
    backgroundColor: "#65aa60",
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  movieTabContent: {
    flexDirection: "row",
    gap: 8,
    alignItems: "flex-start",
  },
  movieImage: {
    width: screenWidth * 0.4,
    height: screenHeight * 0.275,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#6b9d63",
    resizeMode: "cover",
  },
  descriptionContainer: {
    width: screenWidth * 0.45,
    borderRadius: 8,
    borderWidth:1,
    borderColor: "#6b9d63",
    backgroundColor: "#a8e8af",
    marginTop: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  movieInfo: {
    width: screenWidth * 0.45,
    justifyContent: "flex-start",
  },
  titleContainer: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#6b9d63",
    backgroundColor: "#a8e8af",
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  movieTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a4214",
  },
  movieDescription: {
    fontSize: 11,
    color: "#1a4214",
    lineHeight: 14,
  },
  movieMeta: {
    fontSize: 12,
    color: "#d3ffcf",
    marginBottom: 3,
  },
  watchedContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  watchedLabel: {
    fontSize: 14,
    color: "#d3ffcf",
    fontWeight: "600",
  },
  dividerLine: {
    height: 1,
    backgroundColor: "#d3ffcf",
    marginBottom: 4,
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
});
export default Watchlist
