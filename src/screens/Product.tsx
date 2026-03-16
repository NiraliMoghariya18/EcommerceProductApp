import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  TextInput,
  useColorScheme,
} from 'react-native';
import { images } from '../utils/image';
import { rf, rh, rw } from '../utils/responsive';
import { ScrollView, Text } from 'react-native-gesture-handler';
import { items } from './ProductDetails';
import { LightTheme, DarkTheme } from '../utils/colors';
import { useTheme } from '../utils/themeContext';
interface price {
  id: number;
  value: number;
  label: string;
}

const Product = ({ navigation }: any) => {
  const [data, setData] = useState<items[]>([]);
  const [drawerVisible, setDrawerVisible] = useState<Boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [category, setCategory] = useState<string>('groceries');
  const [inputText, setInputText] = useState<string>('');
  const [priceFilter, setPriceFilter] = useState<string | null>('All');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const colorScheme = useColorScheme();
  // const theme =
  //   colorScheme === 'light' ? LightTheme.primary : DarkTheme.primary;
  const { theme } = useTheme();

  const price: price[] = [
    {
      id: 1,
      value: 1,
      label: '0 to 50',
    },
    {
      id: 2,
      value: 2,
      label: '50 to 200',
    },
    {
      id: 3,
      value: 3,
      label: '200 to 2000',
    },
    {
      id: 4,
      value: 4,
      label: '2000 to more',
    },
  ];

  const categoryData = [
    {
      label: 'groceries',
      img: images.groceries,
    },
    {
      label: 'furniture',
      img: images.furniture,
    },
    {
      label: 'beauty',
      img: images.beauty,
    },
    {
      label: 'fragrances',
      img: images.fragrances,
    },
  ];

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://dummyjson.com/products');
      const json = await response.json();
      setData(json.products);
      console.log(json);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error(error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const displayData = useMemo(() => {
    if (data && category) {
      return data.filter(item => {
        const categoryMatch = category === '' || item.category === category;

        const searchMatch = item.title
          .toLowerCase()
          .includes(inputText.toLowerCase());

        let matchesPrice = true;
        if (priceFilter !== null) {
          if (priceFilter === 'All') matchesPrice = item.price >= 0;
          else if (priceFilter === '0 to 50')
            matchesPrice = item.price > 0 && item.price <= 50;
          else if (priceFilter === '50 to 200')
            matchesPrice = item.price >= 50 && item.price <= 200;
          else if (priceFilter === '200 to 2000')
            matchesPrice = item.price >= 200 && item.price <= 2000;
          else if (priceFilter === '2000 to more')
            matchesPrice = item.price >= 2000;
        }
        return categoryMatch && searchMatch && matchesPrice;
      });
    }

    return data;
  }, [category, inputText, data, priceFilter]);

  const ReData = useMemo(() => {
    if (data && category) {
      return data.filter(item => {
        const categoryMatch = category === '' || item.category === category;

        const searchMatch = item.title
          .toLowerCase()
          .includes(inputText.toLowerCase());

        let matchesPrice = true;
        if (priceFilter !== null) {
          if (priceFilter === 'All') matchesPrice = item.price >= 0;
          else if (priceFilter === '0 to 50')
            matchesPrice = item.price > 0 && item.price <= 50;
          else if (priceFilter === '50 to 200')
            matchesPrice = item.price >= 50 && item.price <= 200;
          else if (priceFilter === '200 to 2000')
            matchesPrice = item.price >= 200 && item.price <= 2000;
          else if (priceFilter === '2000 to more')
            matchesPrice = item.price >= 2000;
        }
        const redata = item.discountPercentage > 10 || item.stock <= 0;

        return categoryMatch && searchMatch && matchesPrice && redata;
      });
    }

    return data;
  }, [category, inputText, data, priceFilter]);

  return (
    <View style={[styles.container, { backgroundColor: theme.primary }]}>
      <Text style={[styles.categoryText, { color: theme.fontColor }]}>
        {category}
      </Text>
      {drawerVisible && (
        <View style={styles.menuView}>
          <TouchableOpacity
            onPress={() => setDrawerVisible(false)}
            style={[styles.imageView]}
          >
            <Image source={images.menuBar} />
          </TouchableOpacity>
          <View style={styles.categoryDataView}>
            {categoryData.map(i => {
              return (
                <TouchableOpacity
                  onPress={() => {
                    navigation.navigate('Product');
                    setCategory(i.label);
                    setPriceFilter('All');
                    setInputText('');
                  }}
                  style={[
                    styles.itemView,
                    {
                      backgroundColor:
                        category === i.label ? '#FFFFFF' : '#DD5D79',
                    },
                  ]}
                >
                  <Image
                    source={i.img}
                    style={[
                      styles.item,
                      {
                        tintColor: category === i.label ? '#DD5D79' : '#FFFFFF',
                      },
                    ]}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      )}

      <View style={styles.drawerHeight}>
        {!drawerVisible && (
          <TouchableOpacity
            onPress={() => setDrawerVisible(true)}
            style={styles.imageView}
          >
            <Image source={images.menuBar} style={styles.menubarImage} />
          </TouchableOpacity>
        )}
        <View
          style={[
            styles.flex,
            {
              marginTop: drawerVisible ? rh(36) : rh(0),
            },
          ]}
        >
          <View style={[styles.inputView]}>
            <Image source={images.search} style={styles.search} />
            <TextInput
              placeholder="Type something..."
              style={styles.input}
              value={inputText}
              onChangeText={setInputText}
              placeholderTextColor="#000000A6"
            />
          </View>
          {loading ? (
            <View style={styles.activityIndicatorView}>
              <ActivityIndicator size={'large'} color={'#E0738B'} />
            </View>
          ) : (
            <>
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ flexGrow: 1 }}
              >
                <FlatList
                  data={price}
                  horizontal
                  renderItem={({ item }) => {
                    return (
                      <TouchableOpacity
                        style={styles.priceFlatListView}
                        onPress={() => setPriceFilter(item.label)}
                      >
                        <Text
                          style={[
                            styles.priceLabelText,
                            {
                              color:
                                priceFilter === item.label
                                  ? '#E0738B'
                                  : theme.priceText,
                            },
                          ]}
                        >
                          {item.label !== 'All' && <Text>$</Text>}
                          {item.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  }}
                  style={styles.priceFlatList}
                  contentContainerStyle={styles.priceListContentStyle}
                  showsHorizontalScrollIndicator={false}
                  ListHeaderComponent={() => {
                    return (
                      <TouchableOpacity onPress={() => setPriceFilter('All')}>
                        <Text
                          style={[
                            styles.priceAllText,
                            {
                              color:
                                priceFilter === 'All'
                                  ? '#E0738B'
                                  : theme.priceText,
                            },
                          ]}
                        >
                          All
                        </Text>
                      </TouchableOpacity>
                    );
                  }}
                  scrollEnabled
                />
                <FlatList
                  data={displayData}
                  extraData={selectedId}
                  renderItem={({ item, index }) => {
                    const isSelected = item.id === selectedId;
                    return (
                      <TouchableOpacity
                        style={styles.displayDataView}
                        onPress={() => {
                          navigation.navigate('ProductDetails', {
                            items: item,
                          });
                        }}
                      >
                        <TouchableOpacity
                          onPress={() => {
                            setSelectedId(item.id);
                          }}
                          style={styles.likeImageView}
                        >
                          <Image
                            source={
                              (index = isSelected ? images.love : images.like)
                            }
                            style={styles.likeImage}
                          />
                        </TouchableOpacity>
                        <Image
                          source={{ uri: item.thumbnail }}
                          resizeMode="cover"
                          style={styles.thumbNailImage}
                        />
                        <View style={styles.titleView}>
                          <Text
                            ellipsizeMode="tail"
                            style={styles.titleText}
                            numberOfLines={1}
                          >
                            {item.title}
                          </Text>
                          <Text
                            ellipsizeMode="tail"
                            style={styles.descriptionText}
                            numberOfLines={2}
                          >
                            {item.description}
                          </Text>
                          <View style={styles.priceView}>
                            <Text style={styles.priceText}>${item.price}</Text>
                            <Image source={images.card} />
                          </View>
                        </View>
                      </TouchableOpacity>
                    );
                  }}
                  horizontal
                  contentContainerStyle={styles.displayDataContainStyle}
                  style={styles.displayDataStyle}
                  showsHorizontalScrollIndicator={false}
                  scrollEnabled
                />
                <Text
                  style={[styles.recommendedLabel, { color: theme.fontColor }]}
                >
                  Recommended Products
                </Text>
                <View style={styles.flex}>
                  <FlatList
                    scrollEnabled
                    numColumns={2}
                    data={ReData}
                    style={styles.redataStyle}
                    columnWrapperStyle={styles.recommendedFlatList}
                    contentContainerStyle={styles.reDataContainStyle}
                    renderItem={({ item }) => {
                      return (
                        <TouchableOpacity
                          style={styles.card}
                          onPress={() =>
                            navigation.navigate('ProductDetails', {
                              items: item,
                            })
                          }
                        >
                          <Image
                            source={{ uri: item.thumbnail }}
                            resizeMode="contain"
                            style={styles.cardImage}
                          />
                          <Text
                            ellipsizeMode="tail"
                            style={styles.cardPriceText}
                            numberOfLines={1}
                          >
                            $ {item.price}
                          </Text>
                        </TouchableOpacity>
                      );
                    }}
                  />
                </View>
              </ScrollView>
            </>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    // backgroundColor: '#FFFFFF',
  },
  viewAllButton: {
    borderRadius: rw(9),
    paddingHorizontal: rw(17),
    paddingVertical: rh(7),
  },
  imageView: {
    backgroundColor: '#FFFFFF',
    height: rh(36),
    width: rh(36),
    paddingHorizontal: rw(10),
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: rw(14),
    borderRadius: rw(10),
    borderWidth: 1,
    borderColor: '#E0738B',
  },
  flex: {
    flex: 1,
  },
  categoryDataView: {
    backgroundColor: '#E0738B',
    width: rw(64),
    marginVertical: rh(193),
    gap: rh(36),
    alignItems: 'center',
  },
  item: {
    height: rh(42),
    width: rh(42),
    paddingHorizontal: rw(8),
    paddingVertical: rw(8),
    tintColor: '#FFFFFF',
  },
  drawerHeight: { marginTop: rh(48) },
  itemView: {
    borderWidth: 1,
    borderColor: '#FFFFFF',
    borderRadius: rw(14),
  },
  menubarImage: {
    justifyContent: 'center',
    alignItems: 'center',
    tintColor: '#E0738B',
  },
  inputView: {
    flexDirection: 'row',
    marginHorizontal: rw(14),
    marginBottom: rh(10),
    alignItems: 'center',
    borderRadius: rw(14),
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#DD5D79',
    marginTop: rh(36),
  },

  input: {
    flex: 1,
    color: '#424242',
    paddingVertical: rh(14),
  },

  activityIndicatorView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: rh(400),
    minWidth: rw(415),
  },
  priceFlatListView: { marginBottom: rh(36) },
  priceLabelText: { fontSize: rf(14), fontWeight: 500 },
  priceFlatList: {
    marginTop: rh(26),
    paddingLeft: rw(14),
  },
  priceListContentStyle: { gap: rw(31) },
  priceAllText: {
    fontSize: rf(14),
    fontWeight: 500,
  },
  displayDataView: {
    width: rw(190),
    height: rh(310),
    borderRadius: rw(14),
    backgroundColor: '#FFEFF3',
  },
  likeImageView: { position: 'absolute', zIndex: 1 },
  search: {
    width: rw(18),
    height: rw(18),
    marginLeft: rw(23),
    marginRight: rw(21),
  },
  likeImage: {
    height: rh(14),
    width: rw(16),
    marginTop: rh(14),
    marginLeft: rw(14),
  },
  thumbNailImage: {
    width: rw(190),
    height: rh(187),
  },
  titleView: { margin: rw(14) },
  titleText: { fontWeight: 500, fontSize: rf(14) },
  descriptionText: {
    fontWeight: 400,
    fontSize: rf(14),
    color: '#77838F',
    marginTop: rh(8),
  },
  priceView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: rh(10),
  },
  priceText: {
    fontSize: rf(16),
    fontWeight: 400,
    color: '#DD5D79',
  },
  displayDataStyle: { paddingLeft: rw(14) },
  displayDataContainStyle: { gap: rw(16) },
  recommendedLabel: {
    fontSize: rf(14),
    fontWeight: 900,
    marginTop: rh(36),
    marginBottom: rh(22),
    marginHorizontal: rw(14),
  },
  redataStyle: {
    marginBottom: rw(50),
  },
  reDataContainStyle: {
    marginHorizontal: rw(22),
    gap: rw(16),
  },
  recommendedFlatList: { justifyContent: 'center', gap: '5%' },
  card: {
    width: '50%',
    height: rh(160),
    borderRadius: rw(14),
    alignItems: 'center',
    backgroundColor: '#fff',
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,

    elevation: 5,
  },
  cardImage: {
    width: rw(149),
    height: rh(116),
  },
  cardPriceText: { fontWeight: 500, fontSize: rf(14) },
  categoryText: {
    fontFamily: 'Poppins-Bold',
    fontSize: rf(16),
    // fontWeight: 900,
    marginTop: rh(27),
    position: 'absolute',
    top: 30,
    left: 0,
    right: 0,
    textAlign: 'center',
    textTransform: 'capitalize',
  },
  menuView: {
    backgroundColor: '#E0738B',
    width: rw(64),
    height: '100%',
    paddingTop: rh(48),
  },
});

export default Product;
