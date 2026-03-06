import Map "mo:core/Map";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  type Project = {
    id : Text;
    title : Text;
    formatPreset : FormatPreset;
    createdAt : Time.Time;
    updatedAt : Time.Time;
    state : Text; // Serialized JSON-like state
  };

  module Project {
    public func compare(p1 : Project, p2 : Project) : Order.Order {
      Text.compare(p1.id, p2.id);
    };
  };

  type FormatPreset = {
    #youtube;
    #tiktok;
    #instagram;
  };

  public type UserProfile = {
    name : Text;
  };

  let projects = Map.empty<Principal, Map.Map<Text, Project>>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User profile functions

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get profiles");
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

  // Project CRUD functions

  public query ({ caller }) func getProjects() : async [Project] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get projects");
    };
    switch (projects.get(caller)) {
      case (null) { [] };
      case (?userProjects) {
        userProjects.values().toArray().sort();
      };
    };
  };

  public query ({ caller }) func getProject(projectId : Text) : async Project {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get projects");
    };
    switch (projects.get(caller)) {
      case (null) { Runtime.trap("Project not found") };
      case (?userProjects) {
        switch (userProjects.get(projectId)) {
          case (null) { Runtime.trap("Project not found") };
          case (?project) { project };
        };
      };
    };
  };

  public shared ({ caller }) func createProject(id : Text, title : Text, formatPreset : FormatPreset, state : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create projects");
    };

    let newProject : Project = {
      id;
      title;
      formatPreset;
      createdAt = Time.now();
      updatedAt = Time.now();
      state;
    };

    let userProjects = switch (projects.get(caller)) {
      case (null) { Map.empty<Text, Project>() };
      case (?existing) { existing };
    };

    userProjects.add(id, newProject);
    projects.add(caller, userProjects);
  };

  public shared ({ caller }) func updateProject(id : Text, title : Text, formatPreset : FormatPreset, state : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update projects");
    };

    let userProjects = switch (projects.get(caller)) {
      case (null) { Runtime.trap("Project not found") };
      case (?existing) { existing };
    };

    switch (userProjects.get(id)) {
      case (null) { Runtime.trap("Project not found") };
      case (?existing) {
        let updatedProject : Project = {
          id;
          title;
          formatPreset;
          createdAt = existing.createdAt;
          updatedAt = Time.now();
          state;
        };
        userProjects.add(id, updatedProject);
        projects.add(caller, userProjects);
      };
    };
  };

  public shared ({ caller }) func deleteProject(id : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete projects");
    };

    switch (projects.get(caller)) {
      case (null) { Runtime.trap("Project not found") };
      case (?userProjects) {
        if (not userProjects.containsKey(id)) {
          Runtime.trap("Project not found");
        };
        userProjects.remove(id);
        projects.add(caller, userProjects);
      };
    };
  };
};
