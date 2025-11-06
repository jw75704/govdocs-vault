import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { FileText, Users, Scale, Shield, CheckCircle } from "lucide-react";
import Header from "@/components/Header";

const BestPractices = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          {/* Page Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Data Policy & Governance Best Practices
            </h1>
            <p className="text-xl text-muted-foreground">
              Guidelines for federal data management and stakeholder collaboration
            </p>
          </div>

          {/* Federal Data Governance Section */}
          <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold text-foreground">Federal Data Governance</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    <CardTitle>Data Quality Standards</CardTitle>
                  </div>
                  <CardDescription>
                    Establish clear data quality metrics and validation processes
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Define accuracy, completeness, and timeliness requirements</li>
                    <li>• Implement automated validation checks</li>
                    <li>• Regular data quality audits and reporting</li>
                    <li>• Document data lineage and provenance</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Scale className="h-5 w-5 text-primary" />
                    <CardTitle>Privacy & Compliance</CardTitle>
                  </div>
                  <CardDescription>
                    Ensure adherence to federal privacy regulations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Comply with Privacy Act of 1974</li>
                    <li>• Implement NIST cybersecurity frameworks</li>
                    <li>• Regular privacy impact assessments</li>
                    <li>• Secure data sharing agreements</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="h-5 w-5 text-primary" />
                    <CardTitle>Documentation Standards</CardTitle>
                  </div>
                  <CardDescription>
                    Maintain comprehensive data documentation
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Create detailed data dictionaries</li>
                    <li>• Standardized metadata schemas</li>
                    <li>• Version control for policy changes</li>
                    <li>• Clear data retention policies</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-5 w-5 text-primary" />
                    <CardTitle>Access Management</CardTitle>
                  </div>
                  <CardDescription>
                    Role-based access control and security
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Implement least privilege principles</li>
                    <li>• Multi-factor authentication requirements</li>
                    <li>• Regular access reviews and audits</li>
                    <li>• Secure data transmission protocols</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

          <Separator className="my-12" />

          {/* SLTT Stakeholder Collaboration Section */}
          <section>
            <div className="flex items-center gap-3 mb-6">
              <Users className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold text-foreground">
                Working with SLTT Partners
              </h2>
            </div>
            
            <p className="text-muted-foreground mb-6">
              Best practices for collaborating with State, Local, Tribal, and Territorial stakeholders
            </p>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Badge variant="outline">State Partners</Badge>
                    Intergovernmental Data Sharing
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    <strong>Key Principles:</strong>
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground ml-4">
                    <li>• Establish clear memorandums of understanding (MOUs)</li>
                    <li>• Define data ownership and stewardship responsibilities</li>
                    <li>• Create standardized data exchange formats</li>
                    <li>• Regular coordination meetings and feedback loops</li>
                    <li>• Respect state sovereignty and regulatory frameworks</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Badge variant="outline">Local Partners</Badge>
                    Municipal & County Engagement
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    <strong>Collaboration Strategies:</strong>
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground ml-4">
                    <li>• Provide technical assistance and capacity building</li>
                    <li>• Develop user-friendly data submission portals</li>
                    <li>• Acknowledge resource constraints and provide support</li>
                    <li>• Share aggregated insights and analytics</li>
                    <li>• Foster community of practice networks</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Badge variant="outline">Tribal Partners</Badge>
                    Tribal Sovereignty & Data Governance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    <strong>Essential Considerations:</strong>
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground ml-4">
                    <li>• Honor tribal sovereignty and self-determination</li>
                    <li>• Respect CARE Principles for Indigenous Data Governance</li>
                    <li>• Ensure tribal consultation requirements are met</li>
                    <li>• Protect culturally sensitive information</li>
                    <li>• Support tribal data ownership and control</li>
                    <li>• Provide culturally appropriate communication</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Badge variant="outline">Territorial Partners</Badge>
                    U.S. Territories Collaboration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    <strong>Partnership Guidelines:</strong>
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground ml-4">
                    <li>• Address unique jurisdictional considerations</li>
                    <li>• Ensure equitable resource allocation and support</li>
                    <li>• Account for geographic and infrastructure challenges</li>
                    <li>• Provide language accessibility as needed</li>
                    <li>• Recognize distinct regulatory environments</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

          <Separator className="my-12" />

          {/* General Best Practices */}
          <section>
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Cross-Cutting Best Practices
            </h2>
            
            <Card>
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-lg mb-3 text-foreground">Communication</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Establish regular communication channels</li>
                      <li>• Provide timely updates on policy changes</li>
                      <li>• Create accessible documentation and training</li>
                      <li>• Maintain stakeholder contact directories</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-3 text-foreground">Transparency</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Openly share data governance frameworks</li>
                      <li>• Document decision-making processes</li>
                      <li>• Provide public access to non-sensitive data</li>
                      <li>• Regular reporting on data initiatives</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-3 text-foreground">Standardization</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Adopt common data standards and taxonomies</li>
                      <li>• Use standardized APIs and protocols</li>
                      <li>• Implement consistent metadata practices</li>
                      <li>• Align with federal enterprise architecture</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-3 text-foreground">Continuous Improvement</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Solicit regular stakeholder feedback</li>
                      <li>• Conduct periodic policy reviews</li>
                      <li>• Track and measure outcomes</li>
                      <li>• Adapt to emerging technologies and needs</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
      </main>
    </div>
  );
};

export default BestPractices;
