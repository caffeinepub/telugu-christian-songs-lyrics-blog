import Int "mo:core/Int";
import Text "mo:core/Text";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Type
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Song Type Definition
  public type Song = {
    id : Nat;
    title : Text;
    artist : Text;
    album : Text;
    category : Text;
    lyrics : Text;
    dateAdded : Int;
    viewCount : Nat;
  };

  module Song {
    public func compare(song1 : Song, song2 : Song) : Order.Order {
      Int.compare(song1.dateAdded, song2.dateAdded);
    };
  };

  var nextSongId = 0;

  let songs = Map.empty<Nat, Song>();

  // Add New Song (Admin Only)
  public shared ({ caller }) func addSong(
    title : Text,
    artist : Text,
    album : Text,
    category : Text,
    lyrics : Text
  ) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add songs");
    };

    let songId = nextSongId;
    let newSong : Song = {
      id = songId;
      title;
      artist;
      album;
      category;
      lyrics;
      dateAdded = Time.now();
      viewCount = 0;
    };

    songs.add(songId, newSong);
    nextSongId += 1;
    songId;
  };

  // Get All Songs (Public - no auth required)
  public query func getAllSongs() : async [Song] {
    songs.values().toArray().sort();
  };

  // Get Song by ID (Public - no auth required, but increments view count)
  public shared func getSongById(id : Nat) : async Song {
    switch (songs.get(id)) {
      case (null) { Runtime.trap("Song not found") };
      case (?song) {
        let updatedSong = { song with viewCount = song.viewCount + 1 };
        songs.add(id, updatedSong);
        updatedSong;
      };
    };
  };

  // Search Songs by Title or Artist (Public - no auth required)
  public query func searchSongs(searchTerm : Text) : async [Song] {
    let lowercaseSearchTerm = searchTerm.toLower();
    let filteredSongs = songs.filter(
      func(_id, song) {
        song.title.toLower().contains(#text lowercaseSearchTerm) or
        song.artist.toLower().contains(#text lowercaseSearchTerm)
      }
    );
    filteredSongs.values().toArray().sort();
  };

  // Filter Songs by Category (Public - no auth required)
  public query func getSongsByCategory(category : Text) : async [Song] {
    let filteredSongs = songs.filter(
      func(_id, song) {
        Text.equal(song.category, category);
      }
    );
    filteredSongs.values().toArray().sort();
  };
};
