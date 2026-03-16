import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { rf, rh, rw } from '../utils/responsive';
import { images } from '../utils/image';
import AppIntroSlider from 'react-native-app-intro-slider';
import moment from 'moment';

interface dimensions {
  depth: number;
  height: number;
  width: number;
}
interface reviews {
  comment: string;
  date: string;
  rating: number;
  reviewerEmail: string;
  reviewerName: string;
}
interface meta {
  barcode: string;
  createdAt: string;
  qrCode: string;
  updatedAt: string;
}
export interface items {
  availabilityStatus: string;
  category: string;
  description: string;
  dimensions: dimensions;
  discountPercentage: number;
  id: number;
  images: string[];
  price: number;
  rating: number;
  reviews: reviews;
  tags: string[];
  thumbnail: string;
  meta: meta;
  minimumOrderQuantity: number;
  returnPolicy: string;
  shippingInformation: string;
  sku: string;
  stock: number;
  title: string;
  warrantyInformation: string;
  weight: number;
}
const ProductDetails = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { items } = route.params as { items: any };
  const [isImage, setIsImage] = useState(false);
  const [count, setCount] = useState(1);
  const [activeTag, setActiveTag] = useState<string | null>(items.tags[0]);
  const [showAllReviews, setShowAllReviews] = useState(false);

  const discountAmount = items.price * (items.discountPercentage / 100);
  const discountedPrice = items.price - discountAmount;
  const discount = discountedPrice.toFixed(2);

  const renderItem = ({ item }: any) => {
    return <Image source={{ uri: item }} style={styles.flatListImages} />;
  };
  const imageSource = isImage ? images.love : images.like;

  const reviewLimit = 2;

  const displayedReviews = showAllReviews
    ? items.reviews
    : items.reviews.slice(0, reviewLimit);

  const toggleViewAll = () => {
    setShowAllReviews(!showAllReviews);
  };

  const MAX_STARS = 5;

  const getStarType = (starIndex: number, currentRating: number) => {
    if (starIndex <= Math.floor(currentRating)) {
      return images.star;
    }
    if (starIndex === Math.ceil(currentRating) && currentRating % 1 !== 0) {
      return images.halfStar;
    }
    return images.nullStar;
  };

  const renderStars = () => {
    const stars = [];
    const currentRating = parseFloat(items.rating) || 0;

    for (let i = 1; i <= MAX_STARS; i++) {
      const starSource = getStarType(i, currentRating);
      stars.push(
        <Image key={i} source={starSource} style={styles.starImage} />,
      );
    }
    return stars;
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.goBack, { left: rw(14) }]}
        onPress={() => navigation.goBack()}
      >
        <Image source={images.back} style={styles.goBackImage} />
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.goBack, { right: rw(14) }]}
        onPress={() => setIsImage(previousState => !previousState)}
      >
        <Image source={imageSource} style={styles.likeImage} />
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false}>
        <AppIntroSlider
          data={items.images}
          renderItem={renderItem}
          showNextButton={false}
          showDoneButton={false}
          dotStyle={styles.activeDot}
          activeDotStyle={styles.activeDotStyle}
        />

        <Text style={styles.titleText}>{items.title}</Text>
        <View style={styles.starView}>
          <View style={styles.starContainer}>{renderStars()}</View>
        </View>
        <Text style={styles.descriptionText}>{items.description}</Text>

        <Text style={styles.customReviewText}>Customer Reviews</Text>

        <FlatList
          data={displayedReviews}
          renderItem={({ item }) => {
            return (
              <View style={styles.reviewFlatListView}>
                <View style={styles.ratingView}>
                  <View style={styles.ratingView2}>
                    <Text style={styles.ratingText}>{item.rating}</Text>
                    <Image source={images.star} style={styles.ratingImage} />
                  </View>
                  <Text style={styles.commentText}>{item.comment}</Text>
                </View>
                <View style={styles.customerReviewView}>
                  <Text style={styles.color}>{item.reviewerName}</Text>
                  <View style={styles.verticalLine} />
                  <Text style={styles.color}>
                    {moment(item.date).format('Do MMM YYYY')}
                  </Text>
                </View>
              </View>
            );
          }}
        />
        {items.reviews.length > reviewLimit && (
          <TouchableOpacity onPress={toggleViewAll} style={styles.viewLessView}>
            <Text style={styles.ViewLessText}>
              {showAllReviews ? 'View Less' : 'View All'}
            </Text>
          </TouchableOpacity>
        )}
        <View style={styles.tagView}>
          {items.tags.map((i: string) => {
            const isActive = activeTag === i;

            return (
              <TouchableOpacity
                key={i}
                onPress={() => setActiveTag(i)}
                style={[
                  styles.tagSubView,
                  {
                    backgroundColor: isActive ? '#DD5D79' : '#DD5D7930',
                    width: Dimensions.get('window').width / 3 - 20,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.tagText,
                    {
                      color: isActive ? '#FFFFFF' : '#333333',
                    },
                  ]}
                >
                  {i}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <View style={styles.countMainView}>
          <TouchableOpacity
            onPress={() => setCount(count - 1)}
            style={styles.countView}
          >
            <Image
              source={images.minus}
              style={styles.plusImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={styles.countText}>{count}</Text>
          <TouchableOpacity
            onPress={() => setCount(count + 1)}
            style={styles.countView}
          >
            <Image source={images.plus} style={styles.plusImage} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.bottomBarView}>
        <View style={styles.priceView}>
          <Text style={styles.discountText}>${discount}</Text>
          <Text style={styles.priceText}>${items.price}</Text>
        </View>
        <TouchableOpacity style={styles.addView}>
          <Text style={styles.addText}>Add to Bag</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  image: {
    height: rh(360),
    width: '100%',
    backgroundColor: 'pink',
  },
  starView: {
    marginTop: rh(7),
    marginHorizontal: rw(14),
    flexDirection: 'row',
  },
  starImage: {
    width: rw(15),
    height: rh(15),
    marginRight: rw(3),
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingTop: rh(20),
  },
  activeDot: {
    backgroundColor: 'rgba(255, 0, 0, 0.5)',
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 3,
    marginTop: rh(120),
    opacity: 0.3,
  },
  activeDotStyle: {
    backgroundColor: 'rgba(255, 0, 0, 0.5)',
    width: 12,
    height: 12,
    borderRadius: 6,
    marginHorizontal: 3,
    marginTop: rh(120),
  },
  titleText: {
    fontWeight: 900,
    fontSize: rf(16),
    marginTop: rh(40),
    marginHorizontal: rw(14),
  },
  starContainer: {
    flexDirection: 'row',
  },
  descriptionText: {
    fontWeight: 400,
    fontSize: rf(14),
    marginTop: rh(36),
    marginHorizontal: rw(14),
    lineHeight: rh(24),
    color: '#77838F',
  },
  customReviewText: {
    fontWeight: 900,
    fontSize: rf(16),
    marginTop: rh(36),
    marginHorizontal: rw(14),
    marginBottom: rh(22),
  },
  reviewFlatListView: {
    marginHorizontal: rw(14),
    backgroundColor: '#fff',

    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,

    elevation: 5,
    padding: rw(15),
    borderRadius: rw(10),
    marginBottom: rh(10),
  },
  ratingView: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: rw(10),
  },
  ratingView2: {
    flexDirection: 'row',
    backgroundColor: '#DD5D79',
    alignItems: 'center',
    paddingHorizontal: rw(10),
    paddingVertical: rh(5),
    borderRadius: rw(10),
  },
  ratingText: { fontSize: rf(15), color: '#FFFFFF' },
  verticalLine: {
    height: rh(20),
    width: rw(1),
    backgroundColor: '#898B91',
    marginHorizontal: rw(10),
  },
  ratingImage: { height: rh(15), width: rh(15) },
  goBack: {
    backgroundColor: '#DD5D79',
    position: 'absolute',
    top: rh(48),
    right: 0,
    bottom: 0,
    zIndex: 1,
    height: rh(36),
    width: rw(36),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: rw(10),
  },
  commentText: { fontSize: rf(15), fontWeight: 500 },
  customerReviewView: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: rh(5),
  },
  color: { color: '#898B91' },
  viewLessView: { marginBottom: rh(22), marginHorizontal: rw(14) },
  ViewLessText: {
    fontSize: rf(12),
    textAlign: 'right',
    color: '#DD5D79',
    fontWeight: 600,
  },
  tagView: {
    marginBottom: rh(22),
    flexDirection: 'row',
    marginHorizontal: rw(14),
    flexWrap: 'wrap',
    gap: rh(15),
  },
  tagText: {
    marginHorizontal: rw(21),
    marginVertical: rh(10),
    fontWeight: 400,
    fontSize: rf(14),
  },
  countMainView: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginHorizontal: rw(14),
  },
  countView: {
    backgroundColor: '#DD5D79',
    height: rh(36),
    width: rw(36),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: rw(14),
  },
  plusImage: {
    backgroundColor: '#FFFFFFF',
    width: rw(12),
    height: rh(12),
  },
  bottomBarView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: rh(22),
    marginHorizontal: rw(14),
  },
  priceView: {
    alignItems: 'center',
    gap: rw(10),
    marginLeft: rw(30),
  },
  discountText: { fontSize: rf(17), fontWeight: 500 },
  countText: {
    paddingHorizontal: rw(18),
    fontWeight: 400,
    fontSize: rf(14),
  },
  priceText: {
    fontSize: rf(17),
    fontWeight: 500,
    textDecorationLine: 'line-through',
    color: '#DD5D79',
  },
  addView: {
    borderRadius: rw(14),
    backgroundColor: '#DD5D79',
  },
  addText: {
    marginHorizontal: rw(86),
    marginVertical: rh(17),
    color: '#FFFFFF',
    fontSize: rf(14),
    fontWeight: 700,
  },
  tagSubView: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: rw(13),
  },
  goBackImage: {
    height: rh(12),
    width: rh(12),
    tintColor: '#FFFFFF',
  },
  likeImage: {
    height: rh(14),
    width: rh(16),
    tintColor: '#FFFFFF',
  },
  flatListImages: { width: '100%', height: rh(360) },
});

export default ProductDetails;
