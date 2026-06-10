import React, { Component } from 'react';
import {AppRegistry,Text,View,StyleSheet,Dimensions,TextInput,TouchableHighlight,Image,ScrollView, ImageBackground} from 'react-native';

let deviceHeight = Dimensions.get('window').height;
let deviceWidth = Dimensions.get('window').width;

export default class App extends Component {

  state = {

    feedPage: 'none',
    postPage: 'none',
    accountPage: 'flex',

    currentUserIndex: 0,

    newUserName: 'Enter Username',
    newUserImage: 'Enter Image URL',
    newPostImage: 'Enter Image URL',

    accounts: [
      {
        accountId: 0,
        username: 'KarelTheDog',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdW-l_kmPWCvW9qMO-syQHa0pM4hzK-F3QhQ&s'
      }
    ],

    posts: [
      {
        postId: 0,
        username: 'KarelTheDog',
        userImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdW-l_kmPWCvW9qMO-syQHa0pM4hzK-F3QhQ&s',
        postImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSpE5RVk5dBrUFzSsSqSLpODEFzFj2kQS9WA&s',
        likes: 0,
        liked: 'no'
      }
    ]
  };

  goToFeed = () => {
    this.setState({
      feedPage: 'flex',
      postPage: 'none',
      accountPage: 'none'
    });
  };

  goToPost = () => {
    this.setState({
      feedPage: 'none',
      postPage: 'flex',
      accountPage: 'none'
    });
  };

  goToAccount = () => {
    this.setState({
      feedPage: 'none',
      postPage: 'none',
      accountPage: 'flex'
    });
  };

  switchAccount = (id) => {
    this.setState({
      currentUserIndex: id
    });
  };

  addAccount = () => {
    if (this.state.newUserName != '') {

      if (this.state.newUserImage != '') {

       

      }
    } {

      let newAccount = {
        accountId: this.state.accounts.length,
        username: this.state.newUserName,
        image: this.state.newUserImage
      };

      this.setState({
        accounts: [...this.state.accounts, newAccount],
        newUserName: '',
        newUserImage: ''
      });
    }
  };

  addPost = () => {

    if (this.state.newPostImage != '') {

      let newPost = {
        postId: this.state.posts.length,
        username: this.state.accounts[this.state.currentUserIndex].username,
        userImage: this.state.accounts[this.state.currentUserIndex].image,
        postImage: this.state.newPostImage,
        likes: 0,
        liked: 'no'
      };

      this.setState({
        posts: [newPost, ...this.state.posts],
        newPostImage: '',
        feedPage: 'flex',
        postPage: 'none',
        accountPage: 'none'
      });
    }
  };

  likePost = (id) => {

    let updatedPosts = this.state.posts;

    if (updatedPosts[id].liked == 'no') {
      updatedPosts[id].likes = updatedPosts[id].likes + 1;
      updatedPosts[id].liked = 'yes';
    }

      

    this.setState({
      posts: updatedPosts
    });
  };

  render() {
    return (
      <View style={styles.container}>

       
        <View style={{ display: this.state.feedPage, flex: 1 }}>

          <View style={styles.headerBox}>
            <Text style={styles.headerText}>Image App</Text>
          </View>

          <ScrollView>
            {this.state.posts.map((post, index) => (
              <View style={styles.postCard} key={post.postId}>

                <View style={styles.userRow}>
                  <Image source={{ uri: post.userImage }} style={styles.profilePic} />
                  <Text style={styles.username}>{post.username}</Text>
                </View>

                <Image source={{ uri: post.postImage }} style={styles.postImage} />

                <TouchableHighlight onPress={() => this.likePost(index)}>
                  <View>
                    <Text style={styles.likeText}>
                      ❤️ {post.likes} Likes
                    </Text>
                  </View>
                </TouchableHighlight>

              </View>
            ))}
          </ScrollView>


        </View>

        
        <View style={{ display: this.state.postPage, height: deviceHeight * 0.85, flex:1 }}>

          <View style={styles.headerBox}>
            <Text style={styles.headerText}>Image App</Text>
          </View>

          <View style={styles.postPageContent}>

            <View style={styles.userRow}>
              <Image
                source={{ uri: this.state.accounts[this.state.currentUserIndex].image }}
                style={styles.profilePic}
              />

              <Text style={styles.username}>
                {this.state.accounts[this.state.currentUserIndex].username}
              </Text>
            </View>

            <TextInput
              value={this.state.newPostImage}
              onChangeText={(newPostImage) => this.setState({ newPostImage })}
              style={styles.input}
            />

            <TouchableHighlight onPress={this.addPost}>
              <View style={styles.button}>
                <Text style={styles.buttonText}>Post Image</Text>
              </View>
            </TouchableHighlight>

          </View>
        </View>

        {/* ACCOUNT PAGE */}
        <View style={{ display: this.state.accountPage, height: deviceHeight * 0.85 , flex:1}}>

          <View style={styles.headerBox}>
            <Text style={styles.headerText}>Image App</Text>
          </View>

          <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1518655048521-f130df041f66' }}
            style={styles.accountBackground}
          >

            <ScrollView>

              <Text style={styles.sectionText}>Change Account</Text>

              {this.state.accounts.map((account) => (

                <TouchableHighlight
                  onPress={() => this.switchAccount(account.accountId)}
                  key={account.accountId}
                >

                  <View style={styles.accountRow}>
                    <Image source={{ uri: account.image }} style={styles.profilePic} />
                    <Text style={styles.username}>{account.username}</Text>
                  </View>

                </TouchableHighlight>

              ))}

              <Text style={styles.sectionText}>Add New Account</Text>

              <TextInput
                value={this.state.newUserImage}
                onChangeText={(newUserImage) => this.setState({ newUserImage })}
                style={styles.input}
              />

              <TextInput
                value={this.state.newUserName}
                onChangeText={(newUserName) => this.setState({ newUserName })}
                style={styles.input}
              />

              <TouchableHighlight onPress={this.addAccount}>
                <View style={styles.button}>
                  <Text style={styles.buttonText}>Create Account</Text>
                </View>
              </TouchableHighlight>

            </ScrollView>

          </ImageBackground>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>

          <TouchableHighlight onPress={this.goToFeed}>
            <View style={styles.navButton}>
              <Text style={styles.navText}>Feed</Text>
            </View>
          </TouchableHighlight>

          <TouchableHighlight onPress={this.goToPost}>
            <View style={styles.navButton}>
              <Text style={styles.navText}>Post</Text>
            </View>
          </TouchableHighlight>

          <TouchableHighlight onPress={this.goToAccount}>
            <View style={styles.navButton}>
              <Text style={styles.navText}>Account</Text>
            </View>
          </TouchableHighlight>

        </View>

      </View>
    );
  }
}


const styles = StyleSheet.create({

  container: {
    height: deviceHeight,
    width: deviceWidth,
    backgroundColor: '#efefef'
  },

  headerBox: {
    height: deviceHeight * 0.1,
    backgroundColor: '#e8b36a',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderColor: 'deeppink'
  },

  headerText: {
    fontSize: 30,
    color: 'white',
    fontWeight: 'bold'
  },

  postCard: {
    marginBottom: 15,
    backgroundColor: 'white',
    paddingBottom: 10
  },

  postImage: {
    width: deviceWidth,
    height: 300
  },

  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 5
  },

  profilePic: {
    width: 45,
    height: 45,
    borderRadius: 22,
    margin: 5
  },

  username: {
    color: 'deeppink',
    fontSize: 20
  },

  likeText: {
    fontSize: 20,
    margin: 10
  },

  input: {
    width: deviceWidth * 0.7,
    backgroundColor: '#e8b36a',
    textAlign: 'center',
    padding: 15,
    margin: 15,
    color: 'white'
  },

  button: {
    borderWidth: 1,
    borderColor: 'deeppink',
    backgroundColor: 'white',
    padding: 15,
    margin: 10
  },

  buttonText: {
    color: 'deeppink'
  },

  sectionText: {
    fontSize: 20,
    margin: 15,
    color: 'deeppink'
  },

  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'deeppink',
    padding: 10
  },

  accountBackground: {
    width: deviceWidth,
    height: deviceHeight * 0.75
  },

  footer: {
    height: deviceHeight * 0.15,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#e8b36a'
  },

  navButton: {
    width: deviceWidth * 0.28,
    height: deviceHeight * 0.07,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1
  },

  navText: {
    fontSize: 18
  }
});